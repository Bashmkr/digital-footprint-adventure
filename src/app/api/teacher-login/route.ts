import { NextResponse, type NextRequest } from "next/server";
import { TEACHER_COOKIE, TEACHER_FLAG, TEACHER_MAX_AGE, safeEqual, teacherToken } from "@/lib/teacherAuth";

export const dynamic = "force-dynamic";

const cookieBase = (request: NextRequest) => ({
  path: "/",
  sameSite: "lax" as const,
  secure: request.nextUrl.protocol === "https:",
  maxAge: TEACHER_MAX_AGE,
});

/** Sign in: { password } -> sets the teacher cookie. */
export async function POST(request: NextRequest) {
  const password = process.env.TEACHER_PASSWORD;
  if (!password) return NextResponse.json({ ok: false, error: "not-set-up" }, { status: 503 });
  let given = "";
  try {
    const body = await request.json();
    given = typeof body?.password === "string" ? body.password : "";
  } catch {
    // empty password
  }
  const [want, got] = await Promise.all([teacherToken(password), teacherToken(given)]);
  if (!safeEqual(want, got)) {
    await new Promise((r) => setTimeout(r, 800)); // slow down guessing
    return NextResponse.json({ ok: false, error: "wrong" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(TEACHER_COOKIE, want, { ...cookieBase(request), httpOnly: true });
  res.cookies.set(TEACHER_FLAG, "1", cookieBase(request));
  return res;
}

/** Sign out on this device. */
export async function DELETE(request: NextRequest) {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(TEACHER_COOKIE, "", { ...cookieBase(request), httpOnly: true, maxAge: 0 });
  res.cookies.set(TEACHER_FLAG, "", { ...cookieBase(request), maxAge: 0 });
  return res;
}
