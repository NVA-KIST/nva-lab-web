import { createHmac, timingSafeEqual } from "crypto";

export const ADMIN_COOKIE_NAME = "lab_admin_session";

const SESSION_COOKIE_MAX_AGE = 60 * 60 * 24 * 7;

export const adminSessionCookieOptions = {
  httpOnly: true,
  secure: process.env.NODE_ENV === "production",
  sameSite: "lax" as const,
  path: "/",
  maxAge: SESSION_COOKIE_MAX_AGE
};

export function getSessionToken(): string | null {
  const password = process.env.ADMIN_PASSWORD;
  const secret = process.env.REVALIDATE_SECRET;

  if (!password || !secret) return null;

  return createHmac("sha256", secret).update(`lab-admin:${password}`).digest("hex");
}

export function isValidSession(token: string | undefined): boolean {
  if (!token) return false;

  const expected = getSessionToken();
  if (!expected || token.length !== expected.length) return false;

  try {
    return timingSafeEqual(Buffer.from(token), Buffer.from(expected));
  } catch {
    return false;
  }
}
