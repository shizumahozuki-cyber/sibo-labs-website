import { NextResponse, type NextRequest } from "next/server";
import { sessionCookie } from "@/lib/auth/config";
import { boot } from "@/lib/boot";
import { contentSecurityPolicy } from "@/lib/csp";

const development = process.env.NODE_ENV === "development";
const preview = development && process.env.PORTAL_PREVIEW === "1";

const base64 = (bytes: ArrayBuffer | Uint8Array) => btoa(String.fromCharCode(...new Uint8Array(bytes)));
let bootHash: Promise<string> | undefined;

/**
 * First gate for the private platform: visitors without a session cookie never reach /app.
 * The cookie is only a hint. Every admin page and action verifies the session on the server.
 */
export async function proxy(req: NextRequest) {
  const path = req.nextUrl.pathname;
  const admin = path === "/app/admin" || path.startsWith("/app/admin/");
  let res: NextResponse;
  if (preview || (admin && req.cookies.has(sessionCookie))) {
    // Only scripts that carry this one-time code may run, so text typed by a visitor can never act as a script here.
    const nonce = base64(crypto.getRandomValues(new Uint8Array(16)));
    bootHash ??= crypto.subtle.digest("SHA-256", new TextEncoder().encode(boot)).then(base64);
    const policy = contentSecurityPolicy(`'nonce-${nonce}' 'sha256-${await bootHash}'`);
    const headers = new Headers(req.headers);
    if (!development) headers.set("Content-Security-Policy", policy);
    res = NextResponse.next({ request: { headers } });
    if (!development) res.headers.set("Content-Security-Policy", policy);
  } else {
    const to = admin ? "/admin/login" : `/login?type=${path.startsWith("/app/partner") ? "partner" : "client"}`;
    res = NextResponse.redirect(new URL(to, req.url));
  }
  res.headers.set("X-Robots-Tag", "noindex, nofollow");
  res.headers.set("Cache-Control", "private, no-store");
  return res;
}
export const config = { matcher: "/app/:path*" };
