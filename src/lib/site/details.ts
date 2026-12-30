import "server-only";
import { cache } from "react";
import { site } from "@/data/site";
import { db, errorCode, hasDatabase } from "@/lib/db";

export const socialIds = ["facebook", "linkedin", "youtube", "instagram"] as const;
export type SocialId = (typeof socialIds)[number];
export type SiteDetails = Record<"email" | "phone" | "address" | "hours" | "google" | SocialId, string | null>;

/** `google` is the public code that proves to Google Search Console who owns the website. Values from src/data/site.ts, used until something is saved in the dashboard. */
const defaults = { ...site.contact, google: null, ...Object.fromEntries(site.social.map((s) => [s.id, s.href])) } as SiteDetails;

async function read(): Promise<SiteDetails> {
  if (!hasDatabase()) return defaults;
  for (let attempt = 1; ; attempt++) {
    try {
      const [row] = await db().sql<{ value: Partial<SiteDetails> }>`SELECT value FROM settings WHERE key = 'site'`;
      return { ...defaults, ...row?.value };
    } catch (e) {
      // The very first build runs before the tables exist.
      if (errorCode(e) === "42P01") return defaults;
      // Never publish placeholders because of a hiccup: a failed build leaves the current website online.
      if (attempt === 3) throw e;
      await new Promise((done) => setTimeout(done, attempt * 500));
    }
  }
}

/**
 * Public contact details and social links. Pages are prerendered with them, so visitors never wait for the
 * database. Saving in the dashboard renders the public pages again.
 */
let duringBuild: Promise<SiteDetails> | undefined;
export const getSiteDetails = cache(() => (process.env.NEXT_PHASE === "phase-production-build" ? (duringBuild ??= read()) : read()));
