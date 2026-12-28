import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { netlifyForms } from "./netlify-forms";
import type { InquiryAdapter } from "./types";

/** Posts the inquiry as JSON to a CRM, automation tool or your own endpoint. */
const webhook = (url: string): InquiryAdapter => ({
  name: "webhook",
  async deliver(inquiry) {
    try {
      const res = await fetch(url, {
        method: "POST",
        headers: { "Content-Type": "application/json", ...(process.env.INQUIRY_WEBHOOK_SECRET ? { Authorization: `Bearer ${process.env.INQUIRY_WEBHOOK_SECRET}` } : {}) },
        body: JSON.stringify(inquiry),
        signal: AbortSignal.timeout(10_000),
      });
      if (!res.ok) console.error(`[inquiries] webhook answered ${res.status} for ${inquiry.id}`);
      return { status: res.ok ? "delivered" : "failed" };
    } catch (e) {
      console.error(`[inquiries] webhook failed for ${inquiry.id}`, e instanceof Error ? e.message : e);
      return { status: "failed" };
    }
  },
});

/** Local development only: writes to .data/inquiries.ndjson (ignored by git). */
const development: InquiryAdapter = {
  name: "development",
  async deliver(inquiry) {
    const dir = path.join(process.cwd(), ".data");
    await mkdir(dir, { recursive: true });
    await appendFile(path.join(dir, "inquiries.ndjson"), JSON.stringify(inquiry) + "\n");
    return { status: "development" };
  },
};

const notConfigured: InquiryAdapter = { name: "none", async deliver() { return { status: "not_configured" }; } };

/** Add a CRM by writing another InquiryAdapter and returning it here. */
export function getInquiryAdapter(): InquiryAdapter {
  if (process.env.INQUIRY_WEBHOOK_URL) return webhook(process.env.INQUIRY_WEBHOOK_URL);
  if (process.env.NODE_ENV === "development") return development;
  // Netlify sets both of these on the running server.
  if (process.env.SITE_ID && process.env.URL) return netlifyForms(process.env.URL);
  return notConfigured;
}
