import { ExternalLink } from "lucide-react";
import Link from "next/link";
import { AdminNav } from "@/components/admin/nav";
import { SignOut } from "@/components/admin/sign-out";
import { Logo } from "@/components/ui/logo";
import { getOverview } from "@/lib/admin/queries";
import { requireAdmin } from "@/lib/auth/session";

export const metadata = { title: { default: "Admin dashboard", template: "%s | Admin dashboard" } };

export default async function AdminLayout({ children }: LayoutProps<"/app/admin">) {
  const { email } = await requireAdmin();
  const { counts } = await getOverview();
  return (
    <div data-theme="light" className="admin min-h-dvh bg-mist lg:grid lg:grid-cols-[16.5rem_minmax(0,1fr)]">
      <a href="#main" className="sr-only z-10 rounded-full bg-growth px-5 py-3 font-bold text-navy focus:not-sr-only focus:absolute focus:top-3 focus:left-3">Skip to content</a>
      <header data-theme="dark" className="flex flex-col bg-navy px-4 pt-3 pb-3 text-white lg:sticky lg:top-0 lg:h-dvh lg:p-5 lg:pt-7">
        <div className="flex items-center justify-between lg:mb-8 lg:px-2"><Link prefetch={false} href="/app/admin" aria-label="Dashboard overview" className="flex h-11 items-center"><Logo /></Link><div className="lg:hidden"><SignOut /></div></div>
        <AdminNav fresh={counts.new_inquiries} />
        <div className="mt-auto max-lg:hidden">
          <a href="/" target="_blank" rel="noopener" className="flex min-h-11 items-center gap-2 rounded-xl px-3.5 text-[0.9375rem] font-semibold text-haze hover:text-white"><ExternalLink size={17} aria-hidden />View website</a>
          <SignOut />
          <p className="mt-2 truncate border-t border-white/12 px-3.5 pt-4 text-sm text-haze" title={email}>{email}</p>
        </div>
      </header>
      <main id="main" tabIndex={-1} className="mx-auto w-full max-w-[72rem] px-4 pt-8 pb-28 outline-none md:px-10 md:pt-12">{children}</main>
    </div>
  );
}
