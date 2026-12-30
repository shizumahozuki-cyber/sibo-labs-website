import "server-only";
import { requireAdmin } from "@/lib/auth/session";
import { db } from "@/lib/db";
import { today } from "./format";

export type Inquiry = { id: string; kind: "project" | "partner"; status: string; name: string; business: string; email: string; phone: string; message: string; details: Record<string, string>; received_at: Date };
export type Client = { id: string; name: string; contact_name: string; email: string; phone: string; status: string; inquiry_id: string | null; created_at: Date; projects: number };
export type Project = { id: string; client_id: string; client_name: string; name: string; service: string; stage: string; value: string | null; start_on: string | null; due_on: string | null; summary: string };
export type Partner = { id: string; name: string; business: string; email: string; phone: string; role: string; status: string; terms: string; inquiry_id: string | null; created_at: Date; referrals: number; unpaid: string };
export type Referral = { id: string; customer: string; project_id: string | null; project_name: string | null; commission: string | null; status: string; created_at: Date };
export type Note = { id: string; body: string; created_at: Date };
export type NoteTarget = "inquiry" | "client" | "project" | "partner";
export type Filter = { q?: string; status?: string; kind?: string; page?: number };

export const pageSize = 25;
const uuid = /^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i;
export const isId = (id: string) => uuid.test(id);

/** Search text for ILIKE, with its wildcards taken literally. */
const pattern = (q?: string) => (q?.trim() ? `%${q.trim().slice(0, 100).replace(/[\\%_]/g, "\\$&")}%` : null);
const offset = (page?: number) => (Math.max(1, page ?? 1) - 1) * pageSize;
/** Splits off the total that each row carries. */
const paged = <T extends { total: number }>(rows: T[]) => ({ rows, total: rows[0]?.total ?? 0 });

export async function getOverview() {
  await requireAdmin();
  const { sql } = db();
  const [counts] = await sql<{ new_inquiries: number; open_inquiries: number; active_clients: number; open_projects: number; late_projects: number; active_partners: number; unpaid: string }>`
    SELECT
      (SELECT count(*)::int FROM inquiries WHERE status = 'new') AS new_inquiries,
      (SELECT count(*)::int FROM inquiries WHERE status IN ('contacted', 'qualified')) AS open_inquiries,
      (SELECT count(*)::int FROM clients WHERE status = 'active') AS active_clients,
      (SELECT count(*)::int FROM projects WHERE stage NOT IN ('done', 'cancelled')) AS open_projects,
      (SELECT count(*)::int FROM projects WHERE stage NOT IN ('done', 'cancelled', 'support') AND due_on < ${today()}::date) AS late_projects,
      (SELECT count(*)::int FROM partners WHERE status = 'active') AS active_partners,
      (SELECT coalesce(sum(commission), 0)::text FROM referrals WHERE status = 'approved') AS unpaid`;
  const inquiries = await sql<Inquiry>`SELECT * FROM inquiries ORDER BY received_at DESC LIMIT 6`;
  const projects = await sql<Project>`
    SELECT p.id, p.client_id, c.name AS client_name, p.name, p.service, p.stage, p.value::text, p.start_on::text, p.due_on::text, p.summary
    FROM projects p JOIN clients c ON c.id = p.client_id
    WHERE p.stage NOT IN ('done', 'cancelled') ORDER BY p.due_on NULLS LAST, p.created_at LIMIT 6`;
  return { counts, inquiries, projects };
}

export async function listInquiries({ q, status, kind, page }: Filter, all = false) {
  await requireAdmin();
  const like = pattern(q);
  return paged(await db().sql<Inquiry & { total: number }>`
    SELECT *, count(*) OVER ()::int AS total FROM inquiries
    WHERE (${status ?? null}::text IS NULL OR status = ${status ?? null})
      AND (${kind ?? null}::text IS NULL OR kind = ${kind ?? null})
      AND (${like}::text IS NULL OR concat_ws(' ', name, business, email, phone, message) ILIKE ${like})
    ORDER BY received_at DESC LIMIT ${all ? 10_000 : pageSize} OFFSET ${all ? 0 : offset(page)}`);
}

export async function getInquiry(id: string) {
  await requireAdmin();
  if (!isId(id)) return null;
  const [row] = await db().sql<Inquiry & { client_id: string | null; partner_id: string | null }>`
    SELECT i.*, c.id AS client_id, p.id AS partner_id FROM inquiries i
    LEFT JOIN clients c ON c.inquiry_id = i.id LEFT JOIN partners p ON p.inquiry_id = i.id WHERE i.id = ${id}`;
  return row ?? null;
}

export async function listClients({ q, status, page }: Filter) {
  await requireAdmin();
  const like = pattern(q);
  return paged(await db().sql<Client & { total: number }>`
    SELECT c.*, (SELECT count(*)::int FROM projects WHERE client_id = c.id) AS projects, count(*) OVER ()::int AS total FROM clients c
    WHERE (${status ?? null}::text IS NULL OR status = ${status ?? null})
      AND (${like}::text IS NULL OR concat_ws(' ', name, contact_name, email, phone) ILIKE ${like})
    ORDER BY lower(name) LIMIT ${pageSize} OFFSET ${offset(page)}`);
}

export async function getClient(id: string) {
  await requireAdmin();
  if (!isId(id)) return null;
  const [row] = await db().sql<Client>`SELECT c.*, (SELECT count(*)::int FROM projects WHERE client_id = c.id) AS projects FROM clients c WHERE id = ${id}`;
  return row ?? null;
}

export async function listProjects({ q, status, page }: Filter, clientId?: string) {
  await requireAdmin();
  const like = pattern(q);
  return paged(await db().sql<Project & { total: number }>`
    SELECT p.id, p.client_id, c.name AS client_name, p.name, p.service, p.stage, p.value::text, p.start_on::text, p.due_on::text, p.summary, count(*) OVER ()::int AS total
    FROM projects p JOIN clients c ON c.id = p.client_id
    WHERE (${clientId ?? null}::uuid IS NULL OR p.client_id = ${clientId ?? null}::uuid)
      AND (${status ?? null}::text IS NULL OR p.stage = ${status ?? null})
      AND (${like}::text IS NULL OR concat_ws(' ', p.name, c.name, p.summary) ILIKE ${like})
    ORDER BY p.stage IN ('done', 'cancelled'), p.due_on NULLS LAST, p.created_at DESC LIMIT ${clientId ? 200 : pageSize} OFFSET ${clientId ? 0 : offset(page)}`);
}

export async function getProject(id: string) {
  await requireAdmin();
  if (!isId(id)) return null;
  const [row] = await db().sql<Project>`
    SELECT p.id, p.client_id, c.name AS client_name, p.name, p.service, p.stage, p.value::text, p.start_on::text, p.due_on::text, p.summary
    FROM projects p JOIN clients c ON c.id = p.client_id WHERE p.id = ${id}`;
  return row ?? null;
}

export async function clientChoices() {
  await requireAdmin();
  return db().sql<{ id: string; label: string }>`SELECT id, name AS label FROM clients ORDER BY lower(name)`;
}
export async function projectChoices() {
  await requireAdmin();
  return db().sql<{ id: string; label: string }>`SELECT p.id, p.name || ' (' || c.name || ')' AS label FROM projects p JOIN clients c ON c.id = p.client_id ORDER BY lower(p.name)`;
}

export async function listPartners({ q, status, page }: Filter) {
  await requireAdmin();
  const like = pattern(q);
  return paged(await db().sql<Partner & { total: number }>`
    SELECT p.*, (SELECT count(*)::int FROM referrals WHERE partner_id = p.id) AS referrals,
      (SELECT coalesce(sum(commission), 0)::text FROM referrals WHERE partner_id = p.id AND status = 'approved') AS unpaid, count(*) OVER ()::int AS total
    FROM partners p
    WHERE (${status ?? null}::text IS NULL OR status = ${status ?? null})
      AND (${like}::text IS NULL OR concat_ws(' ', name, business, email, phone) ILIKE ${like})
    ORDER BY lower(name) LIMIT ${pageSize} OFFSET ${offset(page)}`);
}

export async function getPartner(id: string) {
  await requireAdmin();
  if (!isId(id)) return null;
  const [row] = await db().sql<Partner>`
    SELECT p.*, (SELECT count(*)::int FROM referrals WHERE partner_id = p.id) AS referrals,
      (SELECT coalesce(sum(commission), 0)::text FROM referrals WHERE partner_id = p.id AND status = 'approved') AS unpaid
    FROM partners p WHERE id = ${id}`;
  return row ?? null;
}

export async function listReferrals(partnerId: string) {
  await requireAdmin();
  return db().sql<Referral>`
    SELECT r.id, r.customer, r.project_id, p.name AS project_name, r.commission::text, r.status, r.created_at
    FROM referrals r LEFT JOIN projects p ON p.id = r.project_id WHERE r.partner_id = ${partnerId} ORDER BY r.created_at DESC`;
}

export async function listNotes(target: NoteTarget, id: string) {
  await requireAdmin();
  const { sql } = db();
  return sql<Note>`SELECT id, body, created_at FROM notes WHERE ${sql.identifier({ column: `${target}_id` })} = ${id} ORDER BY created_at DESC`;
}
