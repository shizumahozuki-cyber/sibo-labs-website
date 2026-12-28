import * as z from "zod/mini";
import { budgets, contactMethods, serviceChoices } from "@/data/site";

const ids = <T extends readonly { id: string }[]>(list: T) => list.map((x) => x.id) as [string, ...string[]];
const text = (min: number, max: number, message: string) => z.string(message).check(z.trim(), z.minLength(min, message), z.maxLength(max, `Keep this under ${max} characters.`));
const phone = z.string().check(z.trim(), z.regex(/^$|^[+()\d\s.-]{7,20}$/, "Enter a phone number using digits, for example +63 912 345 6789."));
const email = z.string().check(z.trim(), z.minLength(1, "Enter your email so we can reply."), z.email("Check the email address. It should look like name@company.com."));

/** The project inquiry. Used by the browser for quick feedback and by the server as the final check. */
export const projectSchema = z.object({
  name: text(2, 100, "Enter your name."),
  business: text(2, 140, "Enter your business name."),
  email, phone,
  industry: text(1, 80, "Choose the industry closest to yours."),
  service: z.enum(ids(serviceChoices), "Choose the service you need."),
  description: text(20, 4000, "Tell us a little more, at least 20 characters."),
  budget: z.enum(ids(budgets), "Choose a budget range. “Not sure yet” is fine."),
  method: z.enum(ids(contactMethods), "Choose how we should contact you."),
}).check(z.refine((d) => d.method === "email" || d.phone.length > 0, { path: ["phone"], message: "Add a phone number so we can reach you this way." }));

export const partnerSchema = z.object({
  name: text(2, 100, "Enter your name."),
  business: z.string().check(z.trim(), z.maxLength(140)),
  email, phone,
  role: text(1, 60, "Choose the role that fits best."),
  description: text(20, 4000, "Tell us a little more, at least 20 characters."),
});

export type InquiryKind = "project" | "partner";
export const schemas = { project: projectSchema, partner: partnerSchema } as const;
export type FieldErrors = Record<string, string>;

export function validate(kind: InquiryKind, values: Record<string, string>): { data: Record<string, string> | null; errors: FieldErrors } {
  const r = z.safeParse(schemas[kind], values);
  if (r.success) return { data: r.data as Record<string, string>, errors: {} };
  const errors: FieldErrors = {};
  for (const i of r.error.issues) errors[String(i.path[0])] ??= i.message;
  return { data: null, errors };
}
