import type { Metadata } from "next";
import Link from "next/link";
import { Suspense } from "react";
import { AdminSignIn } from "@/components/admin/sign-in";
import { Logo } from "@/components/ui/logo";

export const metadata: Metadata = { title: "Admin sign-in", robots: { index: false, follow: false } };

export default function Page() {
  return (
    <main data-theme="dark" className="night grid min-h-dvh place-items-center px-4 py-14 text-white">
      <div className="w-full max-w-[27rem]">
        <Link href="/" aria-label="Sibo Labs, home" className="mb-8 flex w-fit"><Logo /></Link>
        <div data-theme="light" className="rounded-card bg-white p-7 text-ink shadow-2xl shadow-black/40 md:p-9"><Suspense fallback={<p className="text-body">Loading…</p>}><AdminSignIn /></Suspense></div>
      </div>
    </main>
  );
}
