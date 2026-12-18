import { NextResponse } from "next/server";
import { z } from "zod";
import { ADMIN_SESSION_COOKIE, createAdminSession, verifyAdminCredentials } from "@/lib/auth/admin-session";
import { hasConfiguredAdmin } from "@/repositories/admin-users";
import { apiError } from "@/utils/api-response";
import { clearAdminLoginAttempts, consumeAdminLoginAttempt } from "@/lib/auth/admin-login-rate-limit";

export const runtime = "nodejs";

const loginSchema = z.object({
  email: z.string().trim().email().max(254),
  password: z.string().min(1).max(1024),
  rememberMe: z.boolean().optional().default(false),
});

export async function POST(request: Request) {
  const rateLimit = consumeAdminLoginAttempt(request);
  if (!rateLimit.allowed) {
    const response = apiError("TOO_MANY_ATTEMPTS", "Too many sign-in attempts. Try again later.", 429);
    response.headers.set("Retry-After", String(rateLimit.retryAfterSeconds));
    return response;
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return apiError("INVALID_REQUEST", "Submit a valid sign-in request.", 400);
  }

  const input = loginSchema.safeParse(body);
  if (!input.success) return apiError("INVALID_CREDENTIALS", "Enter a valid email address and password.", 400);

  let admin: Awaited<ReturnType<typeof verifyAdminCredentials>>;
  try {
    if (!await hasConfiguredAdmin()) {
      return apiError("ADMIN_AUTH_NOT_CONFIGURED", "No admin account exists in the database. Run npm run admin:setup.", 503);
    }
    admin = await verifyAdminCredentials(input.data.email, input.data.password);
  } catch {
    return apiError("ADMIN_AUTH_UNAVAILABLE", "Admin sign-in is temporarily unavailable. Check the MongoDB connection.", 503);
  }

  if (!admin) {
    return apiError("INVALID_CREDENTIALS", "Email or password is incorrect.", 401);
  }

  clearAdminLoginAttempts(request);
  const session = await createAdminSession(admin.email, input.data.rememberMe);
  const response = NextResponse.json({ success: true, message: "Signed in successfully.", data: { redirectTo: "/admin/dashboard" } });
  response.cookies.set(ADMIN_SESSION_COOKIE, session.token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: session.maxAge,
  });
  return response;
}
