import Link from "next/link";
import { ProjectEditor } from "@/components/admin/editors";
import { Empty, one, Panel, Title } from "@/components/admin/parts";
import { clientChoices } from "@/lib/admin/queries";

export const metadata = { title: "Add project" };
export default async function NewProject({ searchParams }: PageProps<"/app/admin/projects/new">) {
  const clients = await clientChoices(), wanted = one((await searchParams).client);
  return (
    <>
      <Title back={{ href: "/app/admin/projects", label: "All projects" }}>Add project</Title>
      {clients.length ? <Panel><ProjectEditor clients={clients} clientId={clients.find((c) => c.id === wanted)?.id} /></Panel>
        : <Empty title="Add a client first">Each project belongs to a client. <Link prefetch={false} href="/app/admin/clients/new" className="font-bold text-link underline underline-offset-4">Add a client</Link></Empty>}
    </>
  );
}
