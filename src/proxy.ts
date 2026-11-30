import { NextResponse, type NextRequest } from "next/server";
import { TEACHER_COOKIE, isTeacher } from "@/lib/teacherAuth";

/** Only the teacher (with the password) can open the teacher pages. */
export async function proxy(request: NextRequest) {
  if (await isTeacher(request.cookies.get(TEACHER_COOKIE)?.value)) return NextResponse.next();
  const login = new URL("/teacher-login", request.url);
  login.searchParams.set("next", request.nextUrl.pathname + request.nextUrl.search);
  return NextResponse.redirect(login);
}

export const config = {
  matcher: ["/teacher", "/teacher/:path*"],
};
