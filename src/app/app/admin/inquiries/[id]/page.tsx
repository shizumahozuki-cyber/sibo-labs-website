import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { ActionForm, SelectField } from "@/components/admin/form";
import { Badge, Facts, Mail, Notes, Panel, Tel, Title } from "@/components/admin/parts";
import { inquiryKinds, inquiryStatuses, labelOf } from "@/data/admin";
import { convertInquiry, setInquiryStatus } from "@/lib/admin/actions";
import { formatMoment } from "@/lib/admin/format";
import { getInquiry } from "@/lib/admin/queries";

export const metadata = { title: "Inquiry" };

export default async function InquiryPage({ params }: PageProps<"/app/admin/inquiries/[id]">) {
  const i = await getInquiry((await params).id);
  if (!i) notFound();
  const partner = i.kind === "partner", d = i.details;
  const linked = i.client_id ? { href: `/app/admin/clients/${i.client_id}`, label: "Open the client" } : i.partner_id ? { href: `/app/admin/partners/${i.partner_id}`, label: "Open the partner" } : null;
  return (
    <>
      <Title back={{ href: "/app/admin/inquiries", label: "All inquiries" }} action={<Badge list={inquiryStatuses} id={i.status} />} note={`${labelOf(inquiryKinds, i.kind)}, received ${formatMoment(i.received_at)}`}>{i.business || i.name}</Title>
      <div className="grid items-start gap-6 xl:grid-cols-[minmax(0,1.55fr)_minmax(0,1fr)]">
        <div className="grid gap-6">
          <Panel title="Message"><p className="max-w-[70ch] wrap-anywhere whitespace-pre-line">{i.message}</p></Panel>
          <Panel title="Details">
            <Facts items={[["Name", i.name], ["Business", i.business], ["Email", <Mail key="m" to={i.email} subject={partner ? "Your Sibo Labs partner application" : "Your Sibo Labs inquiry"} />], ["Phone", <Tel key="t" to={i.phone} />],
              ...(partner ? [["Partner role", d.role]] : [["Industry", d.industry], ["Service", d.service], ["Product", d.product === "None" ? "" : d.product], ["Budget", d.budget], ["Prefers contact by", d["contact-method"]]]) as [string, string][]]} />
          </Panel>
          <Notes target="inquiry" id={i.id} />
        </div>
        <div className="grid gap-6">
          <Panel title="Status"><ActionForm action={setInquiryStatus.bind(null, i.id)} submit="Save status" small className="grid gap-4"><SelectField name="status" label="Where this stands" options={inquiryStatuses} value={i.status} /></ActionForm></Panel>
          <Panel title={partner ? "Partner" : "Client"}>
            {linked ? <Link prefetch={false} href={linked.href} className="btn btn-sm btn-ghost-light">{linked.label}</Link>
              : <ActionForm action={convertInquiry.bind(null, i.id)} submit={partner ? "Make this a partner" : "Make this a client"} small className="grid gap-4"><p className="text-body">{partner ? "Creates a partner with these contact details" : "Creates a client and a first project with these details"}, and marks the inquiry as won.</p></ActionForm>}
          </Panel>
          <DeleteButton kind="inquiry" id={i.id} name="this inquiry" warning="Its notes are deleted too. A copy may remain under Forms in Netlify." then="/app/admin/inquiries" />
        </div>
      </div>
    </>
  );
}
