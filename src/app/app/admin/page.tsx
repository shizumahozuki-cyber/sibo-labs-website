import Link from "next/link";
import { Badge, Empty, Row, Rows, Title } from "@/components/admin/parts";
import { inquiryKinds, inquiryStatuses, labelOf, projectStages } from "@/data/admin";
import { formatDate, formatMoment, formatMoney, today } from "@/lib/admin/format";
import { getOverview } from "@/lib/admin/queries";
import { cn } from "@/lib/utils";

export default async function Overview() {
  const { counts: c, inquiries, projects } = await getOverview();
  const figures = [
    { href: "/app/admin/inquiries?status=new", label: "New inquiries", value: c.new_inquiries, note: `${c.open_inquiries} more in progress` },
    { href: "/app/admin/projects", label: "Open projects", value: c.open_projects, note: c.late_projects ? `${c.late_projects} past the due date` : "None past the due date", alert: c.late_projects > 0 },
    { href: "/app/admin/clients?status=active", label: "Active clients", value: c.active_clients },
    { href: "/app/admin/partners", label: "Commission to pay", value: formatMoney(c.unpaid), note: `${c.active_partners} active ${c.active_partners === 1 ? "partner" : "partners"}` },
  ];
  const now = today();
  return (
    <>
      <Title>Overview</Title>
      <ul className="grid gap-px overflow-hidden rounded-2xl border border-ink/10 bg-ink/10 sm:grid-cols-2 xl:grid-cols-4">
        {figures.map((f) => <li key={f.label} className="bg-white"><Link prefetch={false} href={f.href} className="block h-full p-5 transition-colors hover:bg-[#f9fbfd] focus-visible:-outline-offset-3 md:p-6"><span className="block text-[0.9375rem] font-semibold text-body">{f.label}</span><span className="mt-1 block text-[1.9rem] leading-tight font-extrabold tracking-[-0.03em] tabular-nums">{f.value}</span>{f.note && <span className={cn("mt-1 block text-sm", f.alert ? "font-bold text-danger" : "text-body")}>{f.note}</span>}</Link></li>)}
      </ul>
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-xl font-extrabold">Latest inquiries</h2><Link prefetch={false} href="/app/admin/inquiries" className="flex min-h-11 items-center font-bold text-link underline-offset-4 hover:underline">See all inquiries</Link></div>
        {inquiries.length ? <Rows>{inquiries.map((i) => <Row key={i.id} href={`/app/admin/inquiries/${i.id}`} title={i.business || i.name} text={`${labelOf(inquiryKinds, i.kind)} from ${i.name}`} badge={<Badge list={inquiryStatuses} id={i.status} />} meta={formatMoment(i.received_at)} />)}</Rows>
          : <Empty title="No inquiries yet">Everything sent through the Contact and Partners forms will appear here.</Empty>}
      </section>
      <section className="mt-10">
        <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-xl font-extrabold">Projects due next</h2><Link prefetch={false} href="/app/admin/projects" className="flex min-h-11 items-center font-bold text-link underline-offset-4 hover:underline">See all projects</Link></div>
        {projects.length ? <Rows>{projects.map((p) => <Row key={p.id} href={`/app/admin/projects/${p.id}`} title={p.name} text={p.client_name} badge={<Badge list={projectStages} id={p.stage} />} meta={p.due_on ? <span className={cn(p.due_on < now && p.stage !== "support" && "font-bold text-danger")}>{p.due_on < now && p.stage !== "support" ? "Was due " : "Due "}{formatDate(p.due_on)}</span> : "No due date"} />)}</Rows>
          : <Empty title="No open projects">Turn an inquiry into a client, or add a client first and then a project.</Empty>}
      </section>
    </>
  );
}
