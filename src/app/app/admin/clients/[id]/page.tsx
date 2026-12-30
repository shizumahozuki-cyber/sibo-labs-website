import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { ClientEditor } from "@/components/admin/editors";
import { Badge, Empty, Notes, Panel, Row, Rows, Title } from "@/components/admin/parts";
import { clientStatuses, projectStages } from "@/data/admin";
import { formatDate, formatDay } from "@/lib/admin/format";
import { getClient, listProjects } from "@/lib/admin/queries";

export const metadata = { title: "Client" };

export default async function ClientPage({ params }: PageProps<"/app/admin/clients/[id]">) {
  const c = await getClient((await params).id);
  if (!c) notFound();
  const { rows: projects } = await listProjects({}, c.id);
  return (
    <>
      <Title back={{ href: "/app/admin/clients", label: "All clients" }} action={<Badge list={clientStatuses} id={c.status} />} note={<>Client since {formatDay(c.created_at)}.{c.inquiry_id && <> <Link prefetch={false} href={`/app/admin/inquiries/${c.inquiry_id}`} className="font-bold text-link underline underline-offset-4">See the original inquiry</Link></>}</>}>{c.name}</Title>
      <div className="grid gap-6">
        <section>
          <div className="mb-4 flex items-center justify-between gap-4"><h2 className="text-lg font-extrabold">Projects</h2><Link prefetch={false} href={`/app/admin/projects/new?client=${c.id}`} className="btn btn-sm btn-ghost-light bg-white">Add project</Link></div>
          {projects.length ? <Rows>{projects.map((p) => <Row key={p.id} href={`/app/admin/projects/${p.id}`} title={p.name} badge={<Badge list={projectStages} id={p.stage} />} meta={p.due_on ? `Due ${formatDate(p.due_on)}` : "No due date"} />)}</Rows> : <Empty title="No projects yet" />}
        </section>
        <Panel title="Client details"><ClientEditor client={c} /></Panel>
        <Notes target="client" id={c.id} />
        <DeleteButton kind="client" id={c.id} name="this client" warning={projects.length ? `This also deletes ${projects.length === 1 ? "their project" : `their ${projects.length} projects`} and all notes.` : "Its notes are deleted too."} then="/app/admin/clients" />
      </div>
    </>
  );
}
