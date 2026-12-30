import { z } from "zod";
import { clientStatuses, idsOf, partnerRoles, partnerStatuses, projectStages, referralStatuses, serviceOptions } from "@/data/admin";

const short = (max = 140) => z.string().trim().max(max, `Keep this under ${max} characters.`);
const needed = (message: string, max = 140) => short(max).min(1, message);
const email = z.union([z.literal(""), short(200).pipe(z.email("Check the email address. It should look like name@company.com."))]);
const phone = z.string().trim().regex(/^$|^[+()\d\s.-]{7,20}$/, "Use digits, for example +63 912 345 6789.");
const date = z.string().regex(/^$|^\d{4}-\d{2}-\d{2}$/, "Choose a valid date.").refine((v) => !v || !Number.isNaN(Date.parse(v)), "Choose a valid date.").transform((v) => v || null);
const amount = z.string().trim().transform((v) => v.replace(/[,\s₱]/g, "").replace(/^PHP/i, ""))
  .refine((v) => /^$|^\d{1,11}(\.\d{1,2})?$/.test(v), "Enter an amount such as 45000 or 45,000.50.").transform((v) => v || null);

export const clientSchema = z.object({ name: needed("Enter the client's name."), contact_name: short(), email, phone, status: z.enum(idsOf(clientStatuses)) });

export const projectSchema = z.object({
  client_id: z.uuid("Choose a client."), name: needed("Enter a name for the project."), service: z.enum(idsOf(serviceOptions)), stage: z.enum(idsOf(projectStages)),
  value: amount, start_on: date, due_on: date, summary: short(4000),
}).refine((p) => !p.start_on || !p.due_on || p.due_on >= p.start_on, { path: ["due_on"], message: "The due date is before the start date." });

export const partnerSchema = z.object({ name: needed("Enter the partner's name."), business: short(), email, phone, role: z.enum(idsOf(partnerRoles)), status: z.enum(idsOf(partnerStatuses)), terms: short(2000) });

export const referralSchema = z.object({
  customer: needed("Enter who was referred."), project_id: z.union([z.literal(""), z.uuid()]).transform((v) => v || null), commission: amount, status: z.enum(idsOf(referralStatuses)),
});

export const noteSchema = z.object({ body: needed("Write the note first.", 4000) });

/** Links have to go to the network they are for, so a typing mistake cannot send visitors somewhere else. */
const social = (name: string, hosts: string[]) => z.string().trim().max(300, "This link is too long.").superRefine((v, ctx) => {
  if (!v) return;
  let ok = false;
  try { const u = new URL(v); ok = u.protocol === "https:" && hosts.some((h) => u.hostname === h || u.hostname.endsWith(`.${h}`)); } catch { /* not a link */ }
  if (!ok) ctx.addIssue({ code: "custom", message: `Paste the full ${name} link, starting with https://` });
});

/** Accepts the whole tag from Google or only the code inside it. Nothing else from the tag is ever used. */
const googleCode = z.string().trim().max(400, "Paste only the google-site-verification tag.")
  .transform((v) => (v.includes("<") ? (/name=["']google-site-verification["']/i.test(v) ? /content=["']([^"']+)["']/i.exec(v)?.[1] ?? "?" : "?") : v))
  .refine((v) => /^$|^[\w-]{20,100}$/.test(v), "This does not look like Google's tag. In Search Console, choose HTML tag and copy the whole line.");

export const siteSchema = z.object({
  google: googleCode,
  email, phone, address: short(300), hours: short(200),
  facebook: social("Facebook", ["facebook.com", "fb.com"]), linkedin: social("LinkedIn", ["linkedin.com"]),
  youtube: social("YouTube", ["youtube.com", "youtu.be"]), instagram: social("Instagram", ["instagram.com"]),
});
