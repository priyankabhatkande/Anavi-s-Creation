import "server-only";
import { scrypt, timingSafeEqual } from "node:crypto";
import { cookies } from "next/headers";
import { jwtVerify, SignJWT } from "jose";
import { getAuthSessionSecret } from "@/config/env";
import { findAdminByEmail } from "@/repositories/admin-users";

export const ADMIN_SESSION_COOKIE = "anavis_admin_session";
const SESSION_ISSUER = "anavis-creation";
const SESSION_AUDIENCE = "anavis-admin";

export type AdminSession = { email: string; role: "admin" };

const DUMMY_PASSWORD_HASH = `scrypt$${"00".repeat(16)}$${"00".repeat(64)}`;

function derivePasswordHash(password: string, salt: Buffer): Promise<Buffer> {
  return new Promise((resolve, reject) => {
    scrypt(password, salt, 64, (error, derivedKey) => {
      if (error) reject(error);
      else resolve(derivedKey);
    });
  });
}

export async function verifyAdminCredentials(email: string, password: string): Promise<AdminSession | null> {
  const admin = await findAdminByEmail(email);
  const [scheme, saltHex, expectedHex] = (admin?.passwordHash ?? DUMMY_PASSWORD_HASH).split("$");
  const validHash = scheme === "scrypt" && /^[a-f0-9]{32}$/i.test(saltHex ?? "") && /^[a-f0-9]{128}$/i.test(expectedHex ?? "");
  const [, safeSalt, safeHash] = validHash
    ? [scheme, saltHex, expectedHex]
    : DUMMY_PASSWORD_HASH.split("$");

  const actual = await derivePasswordHash(password, Buffer.from(safeSalt ?? "0".repeat(32), "hex"));
  const expected = Buffer.from(safeHash ?? "0".repeat(128), "hex");
  const passwordMatches = expected.length === actual.length && timingSafeEqual(actual, expected);
  return admin && validHash && passwordMatches ? { email: admin.email, role: "admin" } : null;
}

export async function createAdminSession(email: string, rememberMe: boolean): Promise<{ token: string; maxAge: number }> {
  const sessionSecret = getAuthSessionSecret();
  const maxAge = rememberMe ? 60 * 60 * 24 * 30 : 60 * 60 * 8;
  const token = await new SignJWT({ role: "admin", email: email.trim().toLowerCase() })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuer(SESSION_ISSUER)
    .setAudience(SESSION_AUDIENCE)
    .setSubject("admin")
    .setIssuedAt()
    .setExpirationTime(Math.floor(Date.now() / 1000) + maxAge)
    .sign(new TextEncoder().encode(sessionSecret));

  return { token, maxAge };
}

export async function getAdminSession(): Promise<AdminSession | null> {
  const token = (await cookies()).get(ADMIN_SESSION_COOKIE)?.value;
  if (!token) return null;

  try {
    const { payload } = await jwtVerify(token, new TextEncoder().encode(getAuthSessionSecret()), {
      issuer: SESSION_ISSUER,
      audience: SESSION_AUDIENCE,
      subject: "admin",
    });
    if (payload.role !== "admin" || typeof payload.email !== "string") return null;
    return { email: payload.email, role: "admin" };
  } catch {
    return null;
  }
}
