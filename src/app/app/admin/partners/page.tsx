import Link from "next/link";
import { Badge, Empty, Filters, one, pageOf, Pages, pick, Row, Rows, Title } from "@/components/admin/parts";
import { labelOf, partnerRoles, partnerStatuses } from "@/data/admin";
import { formatMoney } from "@/lib/admin/format";
import { listPartners } from "@/lib/admin/queries";

export const metadata = { title: "Partners" };

export default async function Partners({ searchParams }: PageProps<"/app/admin/partners">) {
  const query = await searchParams;
  const filter = { q: one(query.q), status: pick(partnerStatuses, query.status) }, page = pageOf(query);
  const { rows, total } = await listPartners({ ...filter, page });
  return (
    <>
      <Title action={<Link prefetch={false} href="/app/admin/partners/new" className="btn btn-sm btn-primary">Add partner</Link>}>Partners</Title>
      <Filters q={filter.q} selects={[{ name: "status", label: "Status", all: "Every status", options: partnerStatuses, value: filter.status }]} />
      {rows.length ? <Rows>{rows.map((p) => <Row key={p.id} href={`/app/admin/partners/${p.id}`} title={p.name} text={[labelOf(partnerRoles, p.role), p.business].filter(Boolean).join(", ")} badge={<Badge list={partnerStatuses} id={p.status} />} meta={Number(p.unpaid) > 0 ? <span className="font-bold text-ink">{formatMoney(p.unpaid)} to pay</span> : `${p.referrals} ${p.referrals === 1 ? "referral" : "referrals"}`} />)}</Rows>
        : filter.q || filter.status || page > 1 ? <Empty title="Nothing matches">Try fewer words, or choose every status.</Empty>
        : <Empty title="No partners yet">Open a partner application and choose “Make this a partner”, or add one here.</Empty>}
      <Pages page={page} total={total} query={filter} />
    </>
  );
}
