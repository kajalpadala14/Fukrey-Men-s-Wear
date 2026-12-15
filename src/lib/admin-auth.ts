import { cookies } from "next/headers";
import crypto from "node:crypto";

export const ADMIN_COOKIE_NAME = "fukrey_admin_session";

function getAdminSecret(): string {
  return (
    process.env.ADMIN_SESSION_SECRET ||
    process.env.SUPABASE_SERVICE_ROLE_KEY ||
    "fukrey-bijapur-admin-dev-secret"
  );
}

export function getAdminCredentials() {
  const email = process.env.ADMIN_EMAIL || "admin@fukrey.in";
  const password = process.env.ADMIN_PASSWORD || "fukrey2026";
  const isDefaultDemo =
    !process.env.ADMIN_EMAIL && !process.env.ADMIN_PASSWORD;
  return { email, password, isDefaultDemo };
}

export function createAdminSessionToken(email: string): string {
  const payload = `${email}:${Date.now()}`;
  const sig = crypto
    .createHmac("sha256", getAdminSecret())
    .update(payload)
    .digest("hex");
  return Buffer.from(`${payload}:${sig}`).toString("base64url");
}

export function verifyAdminSessionToken(token: string | undefined): boolean {
  if (!token) return false;
  try {
    const decoded = Buffer.from(token, "base64url").toString("utf8");
    const parts = decoded.split(":");
    if (parts.length !== 3) return false;
    const [email, timestamp, sig] = parts;
    const expectedSig = crypto
      .createHmac("sha256", getAdminSecret())
      .update(`${email}:${timestamp}`)
      .digest("hex");
    return crypto.timingSafeEqual(
      Buffer.from(sig, "utf8"),
      Buffer.from(expectedSig, "utf8")
    );
  } catch {
    return false;
  }
}

export async function isAdminAuthenticated(): Promise<boolean> {
  const cookieStore = await cookies();
  const token = cookieStore.get(ADMIN_COOKIE_NAME)?.value;
  return verifyAdminSessionToken(token);
}
