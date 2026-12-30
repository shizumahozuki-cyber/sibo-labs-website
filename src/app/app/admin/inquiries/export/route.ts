import { inquiryKinds, inquiryStatuses, labelOf } from "@/data/admin";
import { formatMoment, today } from "@/lib/admin/format";
import { listInquiries } from "@/lib/admin/queries";
import { getSession } from "@/lib/auth/session";

/** Text that starts like a formula would run in a spreadsheet, so it gets an apostrophe in front. */
const cell = (v: string) => `"${(/^[=+\-@\t\r]/.test(v) ? `'${v}` : v).replace(/"/g, '""')}"`;

export async function GET(req: Request) {
  if ((await getSession())?.role !== "admin") return new Response("Sign in first.", { status: 401 });
  const p = new URL(req.url).searchParams;
  const { rows } = await listInquiries({ q: p.get("q") || undefined, status: p.get("status") || undefined, kind: p.get("kind") || undefined }, true);
  const table = [
    ["Received", "Type", "Status", "Name", "Business", "Email", "Phone", "Industry", "Service", "Product", "Budget", "Contact by", "Partner role", "Message", "Reference"],
    ...rows.map((i) => [formatMoment(i.received_at), labelOf(inquiryKinds, i.kind), labelOf(inquiryStatuses, i.status), i.name, i.business, i.email, i.phone, i.details.industry ?? "", i.details.service ?? "", i.details.product ?? "", i.details.budget ?? "", i.details["contact-method"] ?? "", i.details.role ?? "", i.message, i.id]),
  ];
  // The first character tells Excel that the file is UTF-8.
  return new Response(`\uFEFF${table.map((r) => r.map(cell).join(",")).join("\r\n")}`, {
    headers: { "Content-Type": "text/csv; charset=utf-8", "Content-Disposition": `attachment; filename="sibo-labs-inquiries-${today()}.csv"`, "Cache-Control": "private, no-store" },
  });
}
