import "server-only";
import { readableChoices } from "./labels";
import type { Inquiry, InquiryAdapter } from "./types";

/** Readable values, because this is what arrives in the notification email. Names must match public/__forms.html. */
function toForm(inquiry: Inquiry) {
  const { id, kind, fields: f } = inquiry;
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
  return {
    "form-name": kind === "partner" ? "partner-application" : "project-inquiry",
    subject: oneLine(kind === "partner" ? `New partner application: ${f.name}` : `New project inquiry: ${f.business}`),
    name: f.name, business: f.business || "Not given", email: f.email, phone: f.phone || "Not given",
    ...readableChoices(inquiry), message: f.description, reference: id,
  };
}

/** Saves the inquiry in the site's own Netlify Forms, which then sends the email notifications set up in Netlify. */
export const netlifyForms = (siteUrl: string): InquiryAdapter => ({
  name: "netlify-forms",
  async deliver(inquiry) {
    try {
      const target = new URL("/__forms.html", siteUrl);
      target.protocol = "https:";
      const res = await fetch(target, { method: "POST", body: new URLSearchParams(toForm(inquiry)), redirect: "manual", cache: "no-store", signal: AbortSignal.timeout(10_000) });
      const body = await res.text();
      // When form detection is off, Netlify ignores the post but still answers 200 with the file itself.
      if (res.status === 200 && !body.includes("sibo-form-definitions")) return { status: "delivered" };
      console.error(`[inquiries] Netlify Forms did not accept ${inquiry.id} (status ${res.status})`);
      return { status: "failed" };
    } catch (e) {
      console.error(`[inquiries] Netlify Forms failed for ${inquiry.id}`, e instanceof Error ? e.message : e);
      return { status: "failed" };
    }
  },
});
