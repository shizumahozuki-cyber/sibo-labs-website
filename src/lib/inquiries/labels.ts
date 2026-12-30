import { partners } from "@/data/company";
import { industries } from "@/data/industries";
import { products } from "@/data/products";
import { budgets, contactMethods, serviceChoices } from "@/data/site";
import type { Inquiry } from "./types";

const label = (list: readonly { id: string; label: string }[], id: string) => list.find((x) => x.id === id)?.label ?? id;

/** The chosen options as people read them. Used in the notification email and in the dashboard. */
export function readableChoices({ kind, source, fields: f }: Inquiry): Record<string, string> {
  if (kind === "partner") return { role: partners.roles.find((r) => r.id === f.role)?.name ?? "Not sure yet" };
  return {
    industry: industries.find((i) => i.slug === f.industry)?.name ?? "Other",
    service: label(serviceChoices, f.service),
    product: products.find((p) => p.slug === source.product)?.name ?? "None",
    budget: label(budgets, f.budget),
    "contact-method": label(contactMethods, f.method),
  };
}
