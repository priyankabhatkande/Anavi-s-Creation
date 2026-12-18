import "server-only";

const WINDOW_MS = 15 * 60 * 1000;
const MAX_ATTEMPTS = 5;
const MAX_TRACKED_KEYS = 10_000;

type AttemptWindow = { count: number; expiresAt: number };
const attempts = new Map<string, AttemptWindow>();

function clientAddress(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for")?.split(",", 1)[0]?.trim();
  const realIp = request.headers.get("x-real-ip")?.trim();
  return realIp || forwarded || "unknown";
}

export function consumeAdminLoginAttempt(request: Request): { allowed: true } | { allowed: false; retryAfterSeconds: number } {
  const now = Date.now();
  for (const [key, window] of attempts) {
    if (window.expiresAt <= now) attempts.delete(key);
  }

  const key = clientAddress(request);
  let window = attempts.get(key);
  if (!window || window.expiresAt <= now) {
    window = { count: 0, expiresAt: now + WINDOW_MS };
    attempts.set(key, window);
  }

  if (window.count >= MAX_ATTEMPTS) {
    return { allowed: false, retryAfterSeconds: Math.max(1, Math.ceil((window.expiresAt - now) / 1000)) };
  }

  window.count += 1;
  if (attempts.size > MAX_TRACKED_KEYS) {
    const oldestKey = attempts.keys().next().value;
    if (oldestKey !== undefined) attempts.delete(oldestKey);
  }
  return { allowed: true };
}

export function clearAdminLoginAttempts(request: Request): void {
  attempts.delete(clientAddress(request));
}
