import "server-only";

export type Role = "client" | "partner" | "admin";
export type Session = { userId: string; role: Role };

/**
 * Authentication is not connected, so nobody has a session and every /app route
 * redirects to /login. Replace the body with a real provider lookup that verifies
 * the session on the server. Do not return a session from an unverified cookie.
 */
export async function getSession(): Promise<Session | null> {
  return null;
}

/** Lets developers look at the empty shells locally. Never active in production. */
export const portalPreview = process.env.NODE_ENV === "development" && process.env.PORTAL_PREVIEW === "1";
