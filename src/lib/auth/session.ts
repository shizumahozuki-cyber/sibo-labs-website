import "server-only";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { cache } from "react";
import { z } from "zod";
import { isAdminEmail, sessionCookie } from "./config";

export type Role = "client" | "partner" | "admin";
export type Session = { userId: string; email: string; role: Role };

/** Lets developers open the private area locally without signing in. Never active in production. */
export const portalPreview = process.env.NODE_ENV === "development" && process.env.PORTAL_PREVIEW === "1";

const account = z.object({ id: z.string().min(1), email: z.string().min(3), confirmed_at: z.string().min(1).nullish() });

/**
 * The account behind the session cookie, as Netlify Identity knows it right now, or null.
 * Do not use getUser() from @netlify/identity here: on Netlify's servers it sends the site's own token instead of the
 * visitor's, gets no answer, and falls back to whatever the cookie claims. This asks about the visitor's token only.
 */
async function verifiedAccount() {
  const token = (await cookies()).get(sessionCookie)?.value;
  // Netlify sets URL to the address of this website. Never take the address from the request.
  if (!token || !/^[\w-]+\.[\w-]+\.[\w-]+$/.test(token) || !process.env.URL) return null;
  const res = await fetch(new URL("/.netlify/identity/user", process.env.URL), {
    headers: { Authorization: `Bearer ${token}` }, cache: "no-store", redirect: "error", signal: AbortSignal.timeout(8000),
  });
  if (res.status >= 500 || res.status === 429) throw new Error(`Netlify Identity answered ${res.status}`);
  if (!res.ok) return null;
  return account.parse(await res.json());
}

/**
 * Who is signed in. Only a confirmed address listed in ADMIN_EMAILS counts as an admin.
 * Client and partner accounts do not exist yet, so those roles are never returned.
 */
const check = cache(async (): Promise<Session | "denied" | null> => {
  await connection();
  if (portalPreview) return { userId: "preview", email: "preview@localhost", role: "admin" };
  const user = await verifiedAccount();
  if (!user) return null;
  if (!user.confirmed_at || !isAdminEmail(user.email)) return "denied";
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
