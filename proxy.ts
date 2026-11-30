import { NextRequest, NextResponse } from "next/server";

export function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  const headers = {
    "Cache-Control": "private, no-store",
    "X-Robots-Tag": "noindex, nofollow",
  };

  if (
    pathname === "/research/sostain/admin" ||
    pathname.startsWith("/research/sostain/admin/") ||
    pathname === "/api/research/sostain/admin" ||
    pathname.startsWith("/api/research/sostain/admin/")
  ) {
    return new NextResponse("Not found.", {
      status: 404,
      headers,
    });
  }

  if (
    pathname === "/api" ||
    pathname.startsWith("/api/")
  ) {
    return NextResponse.json(
      {
        success: false,
        message: "This service is temporarily unavailable.",
      },
      {
        status: 503,
        headers,
      }
    );
  }

  return NextResponse.next();
}

export const config = {
  matcher: [
    "/api/:path*",
    "/research/sostain/admin/:path*",
  ],
};
