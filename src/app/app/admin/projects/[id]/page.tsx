import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { ProjectEditor } from "@/components/admin/editors";
import { Badge, Notes, Panel, Title } from "@/components/admin/parts";
import { projectStages } from "@/data/admin";
import { clientChoices, getProject } from "@/lib/admin/queries";

export const metadata = { title: "Project" };

export default async function ProjectPage({ params }: PageProps<"/app/admin/projects/[id]">) {
  const p = await getProject((await params).id);
  if (!p) notFound();
  const clients = await clientChoices();
  return (
    <>
      <Title back={{ href: "/app/admin/projects", label: "All projects" }} action={<Badge list={projectStages} id={p.stage} />} note={<>For <Link prefetch={false} href={`/app/admin/clients/${p.client_id}`} className="font-bold text-link underline underline-offset-4">{p.client_name}</Link></>}>{p.name}</Title>
      <div className="grid gap-6">
        <Panel title="Project details"><ProjectEditor project={p} clients={clients} /></Panel>
        <Notes target="project" id={p.id} />
        <DeleteButton kind="project" id={p.id} name="this project" warning="Its notes are deleted too." then="/app/admin/projects" />
      </div>
    </>
  );
}
