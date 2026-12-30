"use client";
import { openPage } from "@/lib/open-page";

/** Shown when the dashboard cannot start at all, for example while the sign-in service does not answer. */
export default function PrivateAreaError() {
  return <main role="alert" className="grid min-h-dvh place-content-center gap-3 bg-mist p-6 text-ink"><h1 className="text-2xl font-extrabold">The dashboard is not available right now.</h1><p className="max-w-[48ch] text-body">Your data is safe. The sign-in service or the database did not answer in time.</p><button type="button" onClick={() => openPage("/app/admin")} className="btn btn-navy mt-3 w-fit">Try again</button></main>;
}
