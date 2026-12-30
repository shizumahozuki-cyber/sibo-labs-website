import "server-only";
import { db } from "@/lib/db";
import { readableChoices } from "./labels";
import type { InquiryAdapter } from "./types";

/** Saves the inquiry for the admin dashboard. Ids are kept next to the readable labels for later use. */
export const database: InquiryAdapter = {
  name: "database",
  async deliver(inquiry) {
    const f = inquiry.fields;
    const details = JSON.stringify({ ...readableChoices(inquiry), "service-id": f.service ?? "", "role-id": f.role ?? "", page: inquiry.source.page });
    try {
      await db().sql`
        INSERT INTO inquiries (id, kind, name, business, email, phone, message, details, received_at)
        VALUES (${inquiry.id}, ${inquiry.kind}, ${f.name}, ${f.business ?? ""}, ${f.email}, ${f.phone ?? ""}, ${f.description}, ${details}::jsonb, ${inquiry.receivedAt})`;
      return { status: "delivered" };
    } catch (e) {
      console.error(`[inquiries] database did not save ${inquiry.id}`, e instanceof Error ? e.message : e);
      return { status: "failed" };
    }
  },
};
