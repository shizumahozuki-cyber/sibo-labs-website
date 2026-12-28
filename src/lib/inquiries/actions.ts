"use server";
import { randomUUID } from "node:crypto";
import { headers } from "next/headers";
import { products } from "@/data/products";
import { clientKey, rateLimit } from "@/lib/rate-limit";
import { validate, type FieldErrors, type InquiryKind } from "@/lib/validation";
import { getInquiryAdapter } from "./adapters";

export type InquiryState = {
  status: "idle" | "invalid" | "blocked" | "delivered" | "development" | "not_configured" | "failed";
  errors: FieldErrors;
  values: Record<string, string>;
};

const names: Record<InquiryKind, string[]> = {
  project: ["name", "business", "email", "phone", "industry", "service", "description", "budget", "method"],
  partner: ["name", "business", "email", "phone", "role", "description"],
};

export async function submitInquiry(kind: InquiryKind, _prev: InquiryState, form: FormData): Promise<InquiryState> {
  if (kind !== "project" && kind !== "partner") return { status: "failed", errors: {}, values: {} };
  const read = (k: string) => { const v = form.get(k); return typeof v === "string" ? v : ""; };
  const values = Object.fromEntries(names[kind].map((k) => [k, read(k)]));

  // Spam checks: a hidden field people never see, a minimum fill time, and a per-visitor limit.
  const elapsed = Number(read("elapsed") || NaN);
  if (read("company_website") || (Number.isFinite(elapsed) && elapsed < 2500)) return { status: "blocked", errors: {}, values };

  const { data, errors } = validate(kind, values);
  if (!data) return { status: "invalid", errors, values };
  if (!rateLimit(`inquiry:${clientKey(await headers())}`, 5, 10 * 60_000)) return { status: "blocked", errors: {}, values };

  const product = products.find((p) => p.slug === read("product"))?.slug ?? null;
  const result = await getInquiryAdapter().deliver({
    id: randomUUID(), kind, receivedAt: new Date().toISOString(),
    source: { page: kind === "partner" ? "/partners" : "/contact", product }, fields: data,
  });
  return { status: result.status, errors: {}, values: result.status === "delivered" || result.status === "development" ? {} : values };
}
