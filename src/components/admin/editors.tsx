import { clientStatuses, partnerRoles, partnerStatuses, projectStages, referralStatuses, serviceOptions, type Choice } from "@/data/admin";
import { saveClient, savePartner, saveProject, saveReferral } from "@/lib/admin/actions";
import type { Client, Partner, Project, Referral } from "@/lib/admin/queries";
import { ActionForm, AreaField, SelectField, TextField } from "./form";

const grid = "grid gap-5 sm:grid-cols-2";

export function ClientEditor({ client: c }: { client?: Client }) {
  return (
    <ActionForm action={saveClient.bind(null, c?.id ?? null)} submit={c ? "Save changes" : "Add client"} className={grid}>
      <TextField name="name" label="Client name" defaultValue={c?.name} maxLength={140} />
      <TextField name="contact_name" label="Contact person" defaultValue={c?.contact_name} maxLength={140} />
      <TextField name="email" label="Email" type="email" defaultValue={c?.email} />
      <TextField name="phone" label="Phone" type="tel" defaultValue={c?.phone} />
      <SelectField name="status" label="Status" options={clientStatuses} value={c?.status ?? "active"} />
    </ActionForm>
  );
}

export function ProjectEditor({ project: p, clients, clientId }: { project?: Project; clients: Choice[]; clientId?: string }) {
  return (
    <ActionForm action={saveProject.bind(null, p?.id ?? null)} submit={p ? "Save changes" : "Add project"} className={grid}>
      <TextField name="name" label="Project name" defaultValue={p?.name} maxLength={140} />
      <SelectField name="client_id" label="Client" options={clients} empty={p ? undefined : "Choose a client"} value={p?.client_id ?? clientId} />
      <SelectField name="service" label="Service" options={serviceOptions} value={p?.service ?? "website"} />
      <SelectField name="stage" label="Stage" options={projectStages} value={p?.stage ?? "discover"} />
      <TextField name="start_on" label="Start date" type="date" defaultValue={p?.start_on ?? ""} />
      <TextField name="due_on" label="Due date" type="date" defaultValue={p?.due_on ?? ""} />
      <TextField name="value" label="Agreed price in pesos" inputMode="decimal" defaultValue={p?.value ?? ""} hint="Leave empty until it is agreed." />
      <AreaField name="summary" label="Summary" className="sm:col-span-2" rows={5} defaultValue={p?.summary} maxLength={4000} />
    </ActionForm>
  );
}

export function PartnerEditor({ partner: p }: { partner?: Partner }) {
  return (
    <ActionForm action={savePartner.bind(null, p?.id ?? null)} submit={p ? "Save changes" : "Add partner"} className={grid}>
      <TextField name="name" label="Name" defaultValue={p?.name} maxLength={140} />
      <TextField name="business" label="Business" defaultValue={p?.business} maxLength={140} />
      <TextField name="email" label="Email" type="email" defaultValue={p?.email} />
      <TextField name="phone" label="Phone" type="tel" defaultValue={p?.phone} />
      <SelectField name="role" label="Role" options={partnerRoles} value={p?.role ?? "unsure"} />
      <SelectField name="status" label="Status" options={partnerStatuses} value={p?.status ?? "active"} />
      <AreaField name="terms" label="Agreed commission terms" className="sm:col-span-2" hint="Write what you agreed, for example the rate and when it is paid." defaultValue={p?.terms} maxLength={2000} />
    </ActionForm>
  );
}

export function ReferralEditor({ partnerId, referral: r, projects }: { partnerId: string; referral?: Referral; projects: Choice[] }) {
  return (
    <ActionForm action={saveReferral.bind(null, partnerId, r?.id ?? null)} submit={r ? "Save changes" : "Add referral"} clear={!r} small className={grid}>
      <TextField name="customer" label="Referred customer" defaultValue={r?.customer} maxLength={140} />
      <SelectField name="project_id" label="Project" options={projects} empty="No project yet" value={r?.project_id} />
      <TextField name="commission" label="Commission in pesos" inputMode="decimal" defaultValue={r?.commission ?? ""} />
      <SelectField name="status" label="Commission status" options={referralStatuses} value={r?.status ?? "pending"} />
    </ActionForm>
  );
}
