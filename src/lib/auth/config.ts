/** Session cookie set by Netlify Identity after signing in. */
export const sessionCookie = "nf_jwt";

/** Addresses that may open the admin dashboard, from ADMIN_EMAILS (comma separated). Nobody, when it is not set. */
export function isAdminEmail(email: string | undefined) {
  const allowed = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
  return Boolean(email) && allowed.includes(email!.trim().toLowerCase());
}
