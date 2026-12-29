import { NextResponse, type NextRequest } from "next/server";

export function middleware(request: NextRequest) {
  const accept = request.headers.get("accept") ?? "";

  // Serve Markdown when an AI agent explicitly requests text/markdown on the homepage
  if (
    request.nextUrl.pathname === "/" &&
    accept.includes("text/markdown") &&
    !accept.includes("text/html")
  ) {
    return NextResponse.rewrite(new URL("/api/markdown", request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/"],
};
