import type { UserValidateEvent } from "@netlify/functions";

/** Refuses every sign-up except the addresses in ADMIN_EMAILS, even if registration is left open in Netlify. */
const handlers = {
  userValidate(event: UserValidateEvent) {
    const allowed = (process.env.ADMIN_EMAILS ?? "").split(",").map((e) => e.trim().toLowerCase()).filter(Boolean);
    if (!allowed.includes((event.user.email ?? "").trim().toLowerCase())) return event.deny();
  },
};
export default handlers;
