import "server-only";
import { appendFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { hasDatabase } from "@/lib/db";
import { database } from "./database";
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

/**
 * Sends to several places at once. One success is enough to tell the visitor "received", because the
 * details are then safely stored. Every place that failed has already written a line to the server log.
 */
const all = (adapters: InquiryAdapter[]): InquiryAdapter => ({
  name: adapters.map((a) => a.name).join(" + "),
  async deliver(inquiry) {
    const results = await Promise.all(adapters.map((a) => a.deliver(inquiry)));
    return results.find((r) => r.status === "delivered") ?? results[0];
  },
});

/** Add a CRM by writing another InquiryAdapter and adding it here. */
export function getInquiryAdapter(): InquiryAdapter {
  const adapters: InquiryAdapter[] = [];
  if (hasDatabase()) adapters.push(database);
  if (process.env.INQUIRY_WEBHOOK_URL) adapters.push(webhook(process.env.INQUIRY_WEBHOOK_URL));
  // Netlify sets both of these on the running server. Its forms send the email notifications.
  else if (process.env.SITE_ID && process.env.URL) adapters.push(netlifyForms(process.env.URL));
  if (adapters.length) return adapters.length > 1 ? all(adapters) : adapters[0];
  return process.env.NODE_ENV === "development" ? development : notConfigured;
}
