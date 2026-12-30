import Link from "next/link";
import { Badge, Empty, Filters, one, pageOf, Pages, pick, Row, Rows, Title } from "@/components/admin/parts";
import { projectStages } from "@/data/admin";
import { formatDate, today } from "@/lib/admin/format";
import { listProjects } from "@/lib/admin/queries";
import { cn } from "@/lib/utils";

export const metadata = { title: "Projects" };

export default async function Projects({ searchParams }: PageProps<"/app/admin/projects">) {
  const query = await searchParams;
  const filter = { q: one(query.q), status: pick(projectStages, query.status) }, page = pageOf(query), now = today();
  const { rows, total } = await listProjects({ ...filter, page });
  return (
    <>
      <Title action={<Link prefetch={false} href="/app/admin/projects/new" className="btn btn-sm btn-primary">Add project</Link>}>Projects</Title>
      <Filters q={filter.q} selects={[{ name: "status", label: "Stage", all: "Every stage", options: projectStages, value: filter.status }]} />
      {rows.length ? <Rows>{rows.map((p) => { const late = p.due_on !== null && p.due_on < now && !["done", "cancelled", "support"].includes(p.stage); return <Row key={p.id} href={`/app/admin/projects/${p.id}`} title={p.name} text={p.client_name} badge={<Badge list={projectStages} id={p.stage} />} meta={p.due_on ? <span className={cn(late && "font-bold text-danger")}>{late ? "Was due " : "Due "}{formatDate(p.due_on)}</span> : "No due date"} />; })}</Rows>
        : filter.q || filter.status || page > 1 ? <Empty title="Nothing matches">Try fewer words, or choose every stage.</Empty>
        : <Empty title="No projects yet">Each project belongs to a client, so add the client first.</Empty>}
      <Pages page={page} total={total} query={filter} />
    </>
  );
}
