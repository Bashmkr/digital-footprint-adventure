/**
 * Teacher sign-in: the teacher pages are locked with one password that lives
 * only on the server (the TEACHER_PASSWORD environment variable, never NEXT_PUBLIC_).
 * After a correct password the browser keeps a signed, httpOnly cookie.
 * Changing TEACHER_PASSWORD signs every device out.
 * Uses Web Crypto so it runs in the proxy as well as in API routes.
 */
export const TEACHER_COOKIE = "dfa_teacher";
/** Readable flag (no secret in it) so the Welcome screen can show the Teacher button on the teacher's device only. */
export const TEACHER_FLAG = "dfa_t";
export const TEACHER_MAX_AGE = 60 * 60 * 24 * 30; // 30 days

const hex = (buf: ArrayBuffer) => Array.from(new Uint8Array(buf), (b) => b.toString(16).padStart(2, "0")).join("");

/** The cookie value for a password: HMAC-SHA256 keyed by the password. */
export async function teacherToken(password: string): Promise<string> {
  const enc = new TextEncoder();
  const key = await crypto.subtle.importKey("raw", enc.encode(password), { name: "HMAC", hash: "SHA-256" }, false, ["sign"]);
  return hex(await crypto.subtle.sign("HMAC", key, enc.encode("dfa-teacher-v1")));
}

/** Compares two strings without stopping at the first difference. */
export function safeEqual(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let diff = 0;
  for (let i = 0; i < a.length; i++) diff |= a.charCodeAt(i) ^ b.charCodeAt(i);
  return diff === 0;
}

/** True when the request's cookie matches the current TEACHER_PASSWORD. */
export async function isTeacher(cookie: string | undefined): Promise<boolean> {
  const password = process.env.TEACHER_PASSWORD;
  if (!password || !cookie) return false;
  return safeEqual(cookie, await teacherToken(password));
}
