import { ADMIN_SESSION_COOKIE } from "@/lib/auth/admin-session";
import { apiSuccess } from "@/utils/api-response";

export const runtime = "nodejs";

export async function POST() {
  const response = apiSuccess({ signedOut: true }, "Signed out successfully.");
  response.cookies.set(ADMIN_SESSION_COOKIE, "", {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "strict",
    path: "/",
    maxAge: 0,
  });
  return response;
}
