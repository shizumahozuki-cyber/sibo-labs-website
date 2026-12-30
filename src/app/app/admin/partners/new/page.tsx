import { PartnerEditor } from "@/components/admin/editors";
import { Panel, Title } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth/session";

export const metadata = { title: "Add partner" };
export default async function NewPartner() {
  await requireAdmin();
  return <><Title back={{ href: "/app/admin/partners", label: "All partners" }}>Add partner</Title><Panel><PartnerEditor /></Panel></>;
}
