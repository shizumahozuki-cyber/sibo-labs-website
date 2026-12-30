import { Download } from "lucide-react";
import { Badge, Empty, Filters, one, pageOf, Pages, pick, Row, Rows, Title } from "@/components/admin/parts";
import { inquiryKinds, inquiryStatuses, labelOf } from "@/data/admin";
import { formatMoment } from "@/lib/admin/format";
import { listInquiries } from "@/lib/admin/queries";

export const metadata = { title: "Inquiries" };

export default async function Inquiries({ searchParams }: PageProps<"/app/admin/inquiries">) {
  const query = await searchParams;
  const filter = { q: one(query.q), status: pick(inquiryStatuses, query.status), kind: pick(inquiryKinds, query.kind) }, page = pageOf(query);
  const { rows, total } = await listInquiries({ ...filter, page });
  const filtered = Boolean(filter.q || filter.status || filter.kind);
  const params = new URLSearchParams(Object.entries(filter).filter((e): e is [string, string] => Boolean(e[1])));
  return (
    <>
      <Title action={rows.length > 0 && <a href={`/app/admin/inquiries/export?${params}`} className="btn btn-sm btn-ghost-light bg-white"><Download size={17} aria-hidden />Export {total} to a spreadsheet</a>}>Inquiries</Title>
      <Filters q={filter.q} selects={[{ name: "status", label: "Status", all: "Every status", options: inquiryStatuses, value: filter.status }, { name: "kind", label: "Type", all: "Every type", options: inquiryKinds, value: filter.kind }]} />
      {rows.length ? <Rows>{rows.map((i) => <Row key={i.id} href={`/app/admin/inquiries/${i.id}`} title={i.business || i.name} text={`${labelOf(inquiryKinds, i.kind)} from ${i.name}`} badge={<Badge list={inquiryStatuses} id={i.status} />} meta={formatMoment(i.received_at)} />)}</Rows>
        : filtered || page > 1 ? <Empty title="Nothing matches">Try fewer words, or choose every status and type.</Empty>
        : <Empty title="No inquiries yet">Everything sent through the Contact and Partners forms will appear here.</Empty>}
      <Pages page={page} total={total} query={filter} />
    </>
  );
}
