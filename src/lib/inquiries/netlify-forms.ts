import "server-only";
import { partners } from "@/data/company";
import { industries } from "@/data/industries";
import { products } from "@/data/products";
import { budgets, contactMethods, serviceChoices } from "@/data/site";
import type { Inquiry, InquiryAdapter } from "./types";

const label = (list: readonly { id: string; label: string }[], id: string) => list.find((x) => x.id === id)?.label ?? id;

/** Readable values, because this is what arrives in the notification email. Names must match public/__forms.html. */
function toForm({ id, kind, source, fields: f }: Inquiry) {
  const oneLine = (s: string) => s.replace(/\s+/g, " ").trim();
  const shared = { name: f.name, business: f.business || "Not given", email: f.email, phone: f.phone || "Not given" };
  if (kind === "partner") return {
    "form-name": "partner-application", subject: oneLine(`New partner application: ${f.name}`), ...shared,
    role: partners.roles.find((r) => r.id === f.role)?.name ?? "Not sure yet", message: f.description, reference: id,
  };
  return {
    "form-name": "project-inquiry", subject: oneLine(`New project inquiry: ${f.business}`), ...shared,
    industry: industries.find((i) => i.slug === f.industry)?.name ?? "Other", service: label(serviceChoices, f.service),
    product: products.find((p) => p.slug === source.product)?.name ?? "None", budget: label(budgets, f.budget),
    "contact-method": label(contactMethods, f.method), message: f.description, reference: id,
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
