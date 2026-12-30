import "server-only";
import { getUser } from "@netlify/identity";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { isAdminEmail } from "./config";

export type Role = "client" | "partner" | "admin";
export type Session = { userId: string; email: string; role: Role };

/** Lets developers open the private area locally without signing in. Never active in production. */
export const portalPreview = process.env.NODE_ENV === "development" && process.env.PORTAL_PREVIEW === "1";

/**
 * Who is signed in. getUser() sends the session token to Netlify Identity, which checks its signature and expiry,
 * so a made-up cookie gets nowhere. Only a confirmed address listed in ADMIN_EMAILS counts as an admin.
 * Client and partner accounts do not exist yet, so those roles are never returned.
 */
const check = cache(async (): Promise<Session | "denied" | null> => {
  await connection();
  if (portalPreview) return { userId: "preview", email: "preview@localhost", role: "admin" };
  const user = await getUser();
  if (!user) return null;
  if (!user.email || !user.confirmedAt || !isAdminEmail(user.email)) return "denied";
  return { userId: user.id, email: user.email, role: "admin" };
});

export async function getSession(): Promise<Session | null> {
  const session = await check();
  return session === "denied" ? null : session;
}

/** Call this first in every admin page, query and action. The proxy and the layout alone are not protection. */
export async function requireAdmin(): Promise<Session> {
  const session = await check();
  if (session === "denied") redirect("/admin/login?reason=denied");
  if (session?.role !== "admin") redirect("/admin/login?reason=expired");
  return session;
}
