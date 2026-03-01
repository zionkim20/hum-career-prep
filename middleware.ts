import { NextResponse } from "next/server";
import type { NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const { pathname, searchParams } = request.nextUrl;

  // Only handle /prep routes
  if (!pathname.startsWith("/prep")) {
    return NextResponse.next();
  }

  const token = searchParams.get("t");

  if (token) {
    // Set cookie and redirect without the token param
    const url = request.nextUrl.clone();
    url.searchParams.delete("t");

    const response = NextResponse.redirect(url);
    response.cookies.set("hum_token", token, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24 * 90, // 90 days
      path: "/",
    });

    return response;
  }

  return NextResponse.next();
}

export const config = {
  matcher: "/prep/:path*",
};
