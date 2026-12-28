import { NextResponse, type NextRequest } from "next/server";
import { sessionCookie } from "@/lib/auth/config";

const preview = process.env.NODE_ENV === "development" && process.env.PORTAL_PREVIEW === "1";

/**
 * First gate for the private platform: visitors without a session cookie never reach /app.
 * The cookie is only a hint. Each portal page verifies the session and role on the server.
 */
export function proxy(req: NextRequest) {
  const maybeSignedIn = sessionCookie !== null && req.cookies.has(sessionCookie);
  const type = req.nextUrl.pathname.startsWith("/app/partner") ? "partner" : "client";
  const res = maybeSignedIn || preview ? NextResponse.next() : NextResponse.redirect(new URL(`/login?type=${type}`, req.url));
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}
export const config = { matcher: "/app/:path*" };
