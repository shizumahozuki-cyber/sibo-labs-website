import Link from "next/link";
import { redirect } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { portals, type PortalId } from "@/data/portals";
import { getSession, portalPreview } from "@/lib/auth/session";
import { Logo } from "@/components/ui/logo";

/** Server-side guard shared by every private route. Without a matching session it redirects to /login. */
export function PortalShell({ id }: { id: PortalId }) {
  return <Suspense fallback={<p className="p-10">Checking access…</p>}><Guard id={id} /></Suspense>;
}

async function Guard({ id }: { id: PortalId }) {
  await connection();
  const session = await getSession();
  if (!portalPreview && session?.role !== id) redirect(`/login?type=${id === "partner" ? "partner" : "client"}`);
  const p = portals[id];
  return (
    <main data-theme="light" className="grid min-h-dvh bg-mist lg:grid-cols-[17rem_1fr]">
      <aside data-theme="dark" className="bg-navy p-6 text-white">
        <Link href="/" aria-label="Sibo Labs, home"><Logo /></Link>
        <ul className="mt-8 grid gap-1">{p.modules.map((m) => <li key={m} className="rounded-xl px-3 py-2.5 text-[0.9375rem] text-haze">{m}</li>)}</ul>
      </aside>
      <div className="p-6 md:p-12">
        <p className="rounded-xl border border-dashed border-ink/40 bg-white px-4 py-3 font-semibold">Development preview. This shell has no data and is not available in production.</p>
        <h1 className="display-3 mt-10">{p.name}</h1>
        <p className="mt-3 max-w-[60ch] text-body">Planned modules are listed in the sidebar. Connect authentication, permissions and a database before building them.</p>
      </div>
    </main>
  );
}
