import { ChevronDown } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { DeleteButton } from "@/components/admin/delete-button";
import { PartnerEditor, ReferralEditor } from "@/components/admin/editors";
import { Badge, Notes, Panel, Title } from "@/components/admin/parts";
import { partnerStatuses, referralStatuses } from "@/data/admin";
import { formatDay, formatMoney } from "@/lib/admin/format";
import { getPartner, listReferrals, projectChoices } from "@/lib/admin/queries";

export const metadata = { title: "Partner" };

export default async function PartnerPage({ params }: PageProps<"/app/admin/partners/[id]">) {
  const p = await getPartner((await params).id);
  if (!p) notFound();
  const [referrals, projects] = await Promise.all([listReferrals(p.id), projectChoices()]);
  return (
    <>
      <Title back={{ href: "/app/admin/partners", label: "All partners" }} action={<Badge list={partnerStatuses} id={p.status} />} note={<>Partner since {formatDay(p.created_at)}. {Number(p.unpaid) > 0 ? `${formatMoney(p.unpaid)} approved and not yet paid.` : "No commission waiting to be paid."}{p.inquiry_id && <> <Link prefetch={false} href={`/app/admin/inquiries/${p.inquiry_id}`} className="font-bold text-link underline underline-offset-4">See the application</Link></>}</>}>{p.name}</Title>
      <div className="grid gap-6">
        <Panel title="Referrals and commission">
          {referrals.length > 0 && (
            <ul className="mb-7 divide-y divide-ink/10 border-y border-ink/10">
              {referrals.map((r) => (
                <li key={r.id}>
                  <details className="group/r">
                    <summary className="flex min-h-16 list-none flex-wrap items-center gap-x-4 gap-y-1 py-3 [&::-webkit-details-marker]:hidden">
                      <span className="min-w-0 flex-1 basis-48"><span className="block font-bold wrap-anywhere">{r.customer}</span><span className="block text-sm text-body">{r.project_name ?? "No project yet"}, added {formatDay(r.created_at)}</span></span>
                      <span className="font-semibold tabular-nums">{formatMoney(r.commission) ?? "No amount yet"}</span><Badge list={referralStatuses} id={r.status} /><ChevronDown size={18} aria-hidden className="transition-transform duration-200 group-open/r:rotate-180" />
                    </summary>
                    <div className="pt-2 pb-6"><ReferralEditor partnerId={p.id} referral={r} projects={projects} /><div className="mt-3"><DeleteButton kind="referral" id={r.id} name="this referral" /></div></div>
                  </details>
                </li>
              ))}
            </ul>
          )}
          <h3 className="mb-4 font-bold">Add a referral</h3>
          <ReferralEditor partnerId={p.id} projects={projects} />
        </Panel>
        <Panel title="Partner details"><PartnerEditor partner={p} /></Panel>
        <Notes target="partner" id={p.id} />
        <DeleteButton kind="partner" id={p.id} name="this partner" warning={referrals.length ? "This also deletes their referrals, commission records and notes." : "Its notes are deleted too."} then="/app/admin/partners" />
      </div>
    </>
  );
}
