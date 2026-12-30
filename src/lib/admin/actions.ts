"use server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import type { z } from "zod";
import { idsOf, inquiryStatuses } from "@/data/admin";
import { requireAdmin } from "@/lib/auth/session";
import { db, errorCode } from "@/lib/db";
import { isId, type NoteTarget } from "./queries";
import { clientSchema, noteSchema, partnerSchema, projectSchema, referralSchema, siteSchema } from "./schemas";
import type { FormState } from "./state";

/*
 * Every function here can be called by anyone who knows its address, so each one starts with requireAdmin()
 * and treats all arguments as untrusted.
 */
const saved = (message = "Saved."): FormState => ({ status: "saved", errors: {}, message });
const gone: FormState = { status: "failed", errors: {}, message: "This entry no longer exists. Go back to the list." };
const refresh = () => revalidatePath("/app/admin", "layout");

function parse<T extends z.ZodType>(schema: T, form: FormData): { data: z.output<T>; state: null } | { data: null; state: FormState } {
  const values = Object.fromEntries([...form].filter(([k, v]) => typeof v === "string" && !k.startsWith("$")));
  const result = schema.safeParse(values);
  if (result.success) return { data: result.data, state: null };
  const errors: Record<string, string> = {};
  for (const i of result.error.issues) errors[String(i.path[0])] ??= i.message;
  return { data: null, state: { status: "invalid", errors } };
}

/** Runs a database change and turns a problem into a message, so nothing typed is lost. */
async function attempt(work: () => Promise<FormState>): Promise<FormState> {
  try {
    const state = await work();
    refresh();
    return state;
  } catch (e) {
    if (errorCode(e) === "23503") return { status: "failed", errors: {}, message: "The linked entry no longer exists. Reload the page and choose again." };
    console.error("[admin]", e instanceof Error ? e.message : e);
    return { status: "failed", errors: {}, message: "This was not saved. Check your connection and try again." };
  }
}

/* ---------- Inquiries ---------- */

export async function setInquiryStatus(id: string, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const status = idsOf(inquiryStatuses).find((s) => s === form.get("status"));
  if (!isId(id) || !status) return gone;
  return attempt(async () => (await db().sql`UPDATE inquiries SET status = ${status}, updated_at = now() WHERE id = ${id} RETURNING id`).length ? saved("Status saved.") : gone);
}

/** Creates a client (with a first project) or a partner from an inquiry, all or nothing. */
export async function convertInquiry(id: string, prev: FormState): Promise<FormState> {
  await requireAdmin();
  if (!isId(id)) return gone;
  let target = "";
  const connection = await db().pool.connect();
  try {
    await connection.query("BEGIN");
    const { rows: [i] } = await connection.query("SELECT * FROM inquiries WHERE id = $1 FOR UPDATE", [id]);
    if (!i) { await connection.query("ROLLBACK"); return gone; }
    if (i.kind === "partner") {
      const role = i.details["role-id"] || "unsure";
      const { rows: [p] } = await connection.query("INSERT INTO partners (name, business, email, phone, role, inquiry_id) VALUES ($1, $2, $3, $4, $5, $6) RETURNING id", [i.name, i.business, i.email, i.phone, role, id]);
      target = `/app/admin/partners/${p.id}`;
    } else {
      const { rows: [c] } = await connection.query("INSERT INTO clients (name, contact_name, email, phone, inquiry_id) VALUES ($1, $2, $3, $4, $5) RETURNING id", [i.business || i.name, i.name, i.email, i.phone, id]);
      const service = i.details["service-id"] || "other";
      await connection.query("INSERT INTO projects (client_id, name, service, summary) VALUES ($1, $2, $3, $4)", [c.id, `${i.details.service || "Project"} for ${i.business || i.name}`.slice(0, 140), service, i.message]);
      target = `/app/admin/clients/${c.id}`;
    }
    await connection.query("UPDATE inquiries SET status = 'won', updated_at = now() WHERE id = $1", [id]);
    await connection.query("COMMIT");
  } catch (e) {
    await connection.query("ROLLBACK").catch(() => {});
    if (errorCode(e) === "23505") return { ...prev, status: "failed", message: "This inquiry was already converted. Reload the page to see the link." };
    console.error("[admin]", e instanceof Error ? e.message : e);
    return { ...prev, status: "failed", message: "Nothing was created. Try again." };
  } finally {
    connection.release();
  }
  refresh();
  redirect(target);
}

/* ---------- Clients, projects, partners, referrals ---------- */

export async function saveClient(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const { data: c, state } = parse(clientSchema, form);
  if (!c) return state;
  if (id !== null && !isId(id)) return gone;
  let created = "";
  const result = await attempt(async () => {
    const [row] = id
      ? await db().sql<{ id: string }>`UPDATE clients SET name = ${c.name}, contact_name = ${c.contact_name}, email = ${c.email}, phone = ${c.phone}, status = ${c.status}, updated_at = now() WHERE id = ${id} RETURNING id`
      : await db().sql<{ id: string }>`INSERT INTO clients (name, contact_name, email, phone, status) VALUES (${c.name}, ${c.contact_name}, ${c.email}, ${c.phone}, ${c.status}) RETURNING id`;
    if (!row) return gone;
    if (!id) created = row.id;
    return saved();
  });
  if (created) redirect(`/app/admin/clients/${created}`);
  return result;
}

export async function saveProject(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const { data: p, state } = parse(projectSchema, form);
  if (!p) return state;
  if (id !== null && !isId(id)) return gone;
  let created = "";
  const result = await attempt(async () => {
    const [row] = id
      ? await db().sql<{ id: string }>`UPDATE projects SET client_id = ${p.client_id}, name = ${p.name}, service = ${p.service}, stage = ${p.stage}, value = ${p.value}, start_on = ${p.start_on}, due_on = ${p.due_on}, summary = ${p.summary}, updated_at = now() WHERE id = ${id} RETURNING id`
      : await db().sql<{ id: string }>`INSERT INTO projects (client_id, name, service, stage, value, start_on, due_on, summary) VALUES (${p.client_id}, ${p.name}, ${p.service}, ${p.stage}, ${p.value}, ${p.start_on}, ${p.due_on}, ${p.summary}) RETURNING id`;
    if (!row) return gone;
    if (!id) created = row.id;
    return saved();
  });
  if (created) redirect(`/app/admin/projects/${created}`);
  return result;
}

export async function savePartner(id: string | null, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const { data: p, state } = parse(partnerSchema, form);
  if (!p) return state;
  if (id !== null && !isId(id)) return gone;
  let created = "";
  const result = await attempt(async () => {
    const [row] = id
      ? await db().sql<{ id: string }>`UPDATE partners SET name = ${p.name}, business = ${p.business}, email = ${p.email}, phone = ${p.phone}, role = ${p.role}, status = ${p.status}, terms = ${p.terms}, updated_at = now() WHERE id = ${id} RETURNING id`
      : await db().sql<{ id: string }>`INSERT INTO partners (name, business, email, phone, role, status, terms) VALUES (${p.name}, ${p.business}, ${p.email}, ${p.phone}, ${p.role}, ${p.status}, ${p.terms}) RETURNING id`;
    if (!row) return gone;
    if (!id) created = row.id;
    return saved();
  });
  if (created) redirect(`/app/admin/partners/${created}`);
  return result;
}

export async function saveReferral(partnerId: string, id: string | null, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const { data: r, state } = parse(referralSchema, form);
  if (!r) return state;
  if (!isId(partnerId) || (id !== null && !isId(id))) return gone;
  return attempt(async () => {
    const rows = id
      ? await db().sql`UPDATE referrals SET customer = ${r.customer}, project_id = ${r.project_id}, commission = ${r.commission}, status = ${r.status}, updated_at = now() WHERE id = ${id} AND partner_id = ${partnerId} RETURNING id`
      : await db().sql`INSERT INTO referrals (partner_id, customer, project_id, commission, status) VALUES (${partnerId}, ${r.customer}, ${r.project_id}, ${r.commission}, ${r.status}) RETURNING id`;
    return rows.length ? saved(id ? "Saved." : "Referral added.") : gone;
  });
}

/* ---------- Notes and deleting ---------- */

export async function addNote(target: NoteTarget, id: string, _: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const { data: n, state } = parse(noteSchema, form);
  if (!n) return state;
  if (!isId(id) || !["inquiry", "client", "project", "partner"].includes(target)) return gone;
  return attempt(async () => {
    const { sql } = db();
    await sql`INSERT INTO notes (${sql.identifier({ column: `${target}_id` })}, body) VALUES (${id}, ${n.body})`;
    return saved("Note added.");
  });
}

const tables = { inquiry: "inquiries", client: "clients", project: "projects", partner: "partners", referral: "referrals", note: "notes" } as const;
export type Deletable = keyof typeof tables;

export async function remove(kind: Deletable, id: string, then: string | null): Promise<FormState> {
  await requireAdmin();
  if (!isId(id) || !Object.hasOwn(tables, kind)) return gone;
  const result = await attempt(async () => {
    const { sql } = db();
    await sql`DELETE FROM ${sql.identifier({ table: tables[kind] })} WHERE id = ${id}`;
    return saved("Deleted.");
  });
  if (result.status === "saved" && then?.startsWith("/app/admin/")) redirect(then);
  return result;
}

/* ---------- Website details ---------- */

export async function saveSiteDetails(_: FormState, form: FormData): Promise<FormState> {
  await requireAdmin();
  const { data, state } = parse(siteSchema, form);
  if (!data) return state;
  // Empty means "not public": the website then hides the item or shows its placeholder.
  const value = JSON.stringify(Object.fromEntries(Object.entries(data).map(([k, v]) => [k, v || null])));
  const result = await attempt(async () => {
    await db().sql`INSERT INTO settings (key, value) VALUES ('site', ${value}::jsonb) ON CONFLICT (key) DO UPDATE SET value = excluded.value, updated_at = now()`;
    return saved("Saved. The public website now shows these details.");
  });
  if (result.status === "saved") revalidatePath("/", "layout");
  return result;
}
