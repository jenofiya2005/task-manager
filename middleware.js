import { NextResponse } from "next/server";

// This runs before any request to a "protected" page reaches the page itself.
// It only checks whether the auth cookie EXISTS (fast, works everywhere).
// The actual token verification (is it valid / not expired) happens
// server-side in the API routes via lib/auth.js.
export function middleware(req) {
  const token = req.cookies.get("auth_token");

  if (!token) {
    const loginUrl = new URL("/login", req.url);
    return NextResponse.redirect(loginUrl);
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/dashboard/:path*"],
};
