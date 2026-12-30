import { ClientEditor } from "@/components/admin/editors";
import { Panel, Title } from "@/components/admin/parts";
import { requireAdmin } from "@/lib/auth/session";

export const metadata = { title: "Add client" };
export default async function NewClient() {
  await requireAdmin();
  return <><Title back={{ href: "/app/admin/clients", label: "All clients" }}>Add client</Title><Panel><ClientEditor /></Panel></>;
}
