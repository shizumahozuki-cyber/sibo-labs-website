import { ArrowLeft, ChevronRight, Search } from "lucide-react";
import Link from "next/link";
import { labelOf, type Choice, type Tone } from "@/data/admin";
import { formatMoment } from "@/lib/admin/format";
import { addNote } from "@/lib/admin/actions";
import { listNotes, pageSize, type NoteTarget } from "@/lib/admin/queries";
import { cn } from "@/lib/utils";
import { DeleteButton } from "./delete-button";
import { ActionForm, AreaField } from "./form";

const tones: Record<Tone, string> = { blue: "bg-[#dfecff] text-[#154b98]", amber: "bg-[#fdeecb] text-[#6f4a00]", green: "bg-[#def5d6] text-[#1c5f15]", grey: "bg-[#e6ebf2] text-[#3f4e66]", red: "bg-[#fbe0e4] text-[#9b1c2e]" };

export function Badge({ list, id }: { list: readonly Choice[]; id: string }) {
  return <span className={cn("inline-flex w-fit items-center rounded-full px-2.5 py-0.5 text-[0.8125rem] font-bold whitespace-nowrap", tones[list.find((x) => x.id === id)?.tone ?? "grey"])}>{labelOf(list, id)}</span>;
}

export function Title({ children, back, action, note }: { children: React.ReactNode; back?: { href: string; label: string }; action?: React.ReactNode; note?: React.ReactNode }) {
  return (
    <div className="mb-7">
      {back && <Link prefetch={false} href={back.href} className="mb-2 inline-flex min-h-11 items-center gap-1.5 text-[0.9375rem] font-bold text-link underline-offset-4 hover:underline"><ArrowLeft size={16} aria-hidden />{back.label}</Link>}
      <div className="flex flex-wrap items-center justify-between gap-4"><h1 className="min-w-0 text-[clamp(1.6rem,1.2rem+1.2vw,2.1rem)] font-extrabold wrap-anywhere">{children}</h1>{action}</div>
      {note && <div className="mt-2 max-w-[65ch] text-body">{note}</div>}
    </div>
  );
}

export function Panel({ title, action, children, className }: { title?: string; action?: React.ReactNode; children: React.ReactNode; className?: string }) {
  return <section className={cn("rounded-2xl border border-ink/10 bg-white p-5 md:p-7", className)}>{title && <div className="mb-5 flex flex-wrap items-center justify-between gap-3"><h2 className="text-lg font-extrabold">{title}</h2>{action}</div>}{children}</section>;
}

export function Empty({ title, children }: { title: string; children?: React.ReactNode }) {
  return <div className="rounded-2xl border border-dashed border-ink/25 px-6 py-12 text-center"><p className="text-lg font-bold">{title}</p>{children && <div className="mx-auto mt-1.5 max-w-[48ch] text-body">{children}</div>}</div>;
}

/** A list of links. Reads as a table on wide screens and as stacked cards on a phone. */
export function Rows({ children }: { children: React.ReactNode }) {
  return <ul className="divide-y divide-ink/10 overflow-hidden rounded-2xl border border-ink/10 bg-white">{children}</ul>;
}
export function Row({ href, title, text, badge, meta }: { href: string; title: string; text?: React.ReactNode; badge: React.ReactNode; meta?: React.ReactNode }) {
  return (
    <li>
      <Link prefetch={false} href={href} className="grid grid-cols-[1fr_auto] items-center gap-x-4 gap-y-1.5 px-5 py-4 transition-colors duration-150 hover:bg-mist focus-visible:-outline-offset-3 md:grid-cols-[minmax(0,1fr)_8.5rem_11rem_1.25rem]">
        <span className="min-w-0"><span className="block truncate font-bold">{title}</span>{text && <span className="block truncate text-[0.9375rem] text-body">{text}</span>}</span>
        <span>{badge}</span>
        <span className="col-span-2 text-[0.9375rem] text-body tabular-nums md:col-span-1">{meta}</span>
        <ChevronRight size={18} aria-hidden className="text-ink/40 max-md:hidden" />
      </Link>
    </li>
  );
}

export type Query = Record<string, string | string[] | undefined>;
export const one = (v: string | string[] | undefined) => (Array.isArray(v) ? v[0] : v) || undefined;
/** Keeps only known choices from the address, so a wrong link shows the full list instead of an error. */
export const pick = (list: readonly Choice[], v: string | string[] | undefined) => list.find((x) => x.id === one(v))?.id;
export const pageOf = (q: Query) => Math.min(10_000, Math.max(1, Math.floor(Number(one(q.page))) || 1));

export function Filters({ q, selects }: { q?: string; selects: { name: string; label: string; all: string; options: readonly Choice[]; value?: string }[] }) {
  return (
    <form method="get" role="search" className="mb-5 flex flex-wrap gap-3">
      <label className="relative min-w-[13rem] flex-1"><span className="sr-only">Search</span><Search size={18} aria-hidden className="pointer-events-none absolute top-1/2 left-4 -translate-y-1/2 text-body" /><input key={q} type="search" name="q" defaultValue={q} placeholder="Search" maxLength={100} className="field pl-11!" /></label>
      {selects.map((s) => <label key={s.name} className="w-full sm:w-52"><span className="sr-only">{s.label}</span><select key={s.value} name={s.name} defaultValue={s.value ?? ""} className="field"><option value="">{s.all}</option>{s.options.map((o) => <option key={o.id} value={o.id}>{o.label}</option>)}</select></label>)}
      <button type="submit" className="btn btn-ghost-light bg-white">Apply</button>
    </form>
  );
}

export function Pages({ page, total, query }: { page: number; total: number; query: Record<string, string | undefined> }) {
  const last = Math.ceil(total / pageSize);
  if (last < 2) return null;
  const href = (n: number) => `?${new URLSearchParams(Object.entries({ ...query, page: String(n) }).filter((e): e is [string, string] => Boolean(e[1])))}`;
  return (
    <nav aria-label="Pages" className="mt-5 flex items-center justify-between gap-4">
      {page > 1 ? <Link prefetch={false} href={href(page - 1)} className="btn btn-sm btn-ghost-light bg-white">Previous</Link> : <span />}
      <span className="text-body tabular-nums">Page {page} of {last}</span>
      {page < last ? <Link prefetch={false} href={href(page + 1)} className="btn btn-sm btn-ghost-light bg-white">Next</Link> : <span />}
    </nav>
  );
}

export async function Notes({ target, id }: { target: NoteTarget; id: string }) {
  const notes = await listNotes(target, id);
  return (
    <Panel title="Private notes">
      <ActionForm action={addNote.bind(null, target, id)} submit="Add note" clear small className="grid gap-4"><AreaField name="body" label="New note" rows={3} maxLength={4000} hint="Only visible in this dashboard." /></ActionForm>
      {notes.length > 0 && (
        <ul className="mt-6 divide-y divide-ink/10 border-t border-ink/10">
          {notes.map((n) => <li key={n.id} className="flex items-start gap-3 py-4"><div className="min-w-0 flex-1"><p className="wrap-anywhere whitespace-pre-line">{n.body}</p><p className="mt-1 text-sm text-body">{formatMoment(n.created_at)}</p></div><DeleteButton kind="note" id={n.id} name="this note" compact /></li>)}
        </ul>
      )}
    </Panel>
  );
}

export function Facts({ items }: { items: [string, React.ReactNode][] }) {
  return <dl className="grid gap-x-8 gap-y-4 sm:grid-cols-2">{items.map(([k, v]) => <div key={k}><dt className="text-sm text-body">{k}</dt><dd className="font-semibold wrap-anywhere">{v || <span className="font-normal text-body">Not given</span>}</dd></div>)}</dl>;
}
export const Mail = ({ to, subject }: { to: string; subject?: string }) => (to ? <a className="text-link underline underline-offset-4" href={`mailto:${to}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`}>{to}</a> : null);
export const Tel = ({ to }: { to: string }) => (to ? <a className="text-link underline underline-offset-4" href={`tel:${to.replace(/[^+\d]/g, "")}`}>{to}</a> : null);
