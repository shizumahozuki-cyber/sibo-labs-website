import Link from "next/link";
import { Badge, Empty, Filters, one, pageOf, Pages, pick, Row, Rows, Title } from "@/components/admin/parts";
import { clientStatuses } from "@/data/admin";
import { listClients } from "@/lib/admin/queries";

export const metadata = { title: "Clients" };

export default async function Clients({ searchParams }: PageProps<"/app/admin/clients">) {
  const query = await searchParams;
  const filter = { q: one(query.q), status: pick(clientStatuses, query.status) }, page = pageOf(query);
  const { rows, total } = await listClients({ ...filter, page });
  return (
    <>
      <Title action={<Link prefetch={false} href="/app/admin/clients/new" className="btn btn-sm btn-primary">Add client</Link>}>Clients</Title>
      <Filters q={filter.q} selects={[{ name: "status", label: "Status", all: "Every status", options: clientStatuses, value: filter.status }]} />
      {rows.length ? <Rows>{rows.map((c) => <Row key={c.id} href={`/app/admin/clients/${c.id}`} title={c.name} text={c.contact_name || c.email} badge={<Badge list={clientStatuses} id={c.status} />} meta={`${c.projects} ${c.projects === 1 ? "project" : "projects"}`} />)}</Rows>
        : filter.q || filter.status || page > 1 ? <Empty title="Nothing matches">Try fewer words, or choose every status.</Empty>
        : <Empty title="No clients yet">Open an inquiry and choose “Make this a client”, or add one here.</Empty>}
      <Pages page={page} total={total} query={filter} />
    </>
  );
}
