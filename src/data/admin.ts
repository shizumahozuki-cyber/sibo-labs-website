import { partners } from "@/data/company";
import { serviceChoices } from "@/data/site";

/** Choices in the admin dashboard. The ids of statuses and stages are also checked by the database. */
export type Tone = "blue" | "amber" | "green" | "grey" | "red";
export type Choice = { id: string; label: string; tone?: Tone };

export const inquiryStatuses = [
  { id: "new", label: "New", tone: "blue" },
  { id: "contacted", label: "Contacted", tone: "amber" },
  { id: "qualified", label: "Qualified", tone: "amber" },
  { id: "won", label: "Won", tone: "green" },
  { id: "lost", label: "Lost", tone: "grey" },
] as const satisfies readonly Choice[];

export const inquiryKinds = [{ id: "project", label: "Project inquiry" }, { id: "partner", label: "Partner application" }] as const;

export const clientStatuses = [
  { id: "active", label: "Active", tone: "green" },
  { id: "paused", label: "Paused", tone: "amber" },
  { id: "past", label: "Past", tone: "grey" },
] as const satisfies readonly Choice[];

export const projectStages = [
  { id: "discover", label: "Discover", tone: "blue" },
  { id: "plan", label: "Plan", tone: "blue" },
  { id: "build", label: "Build", tone: "amber" },
  { id: "launch", label: "Launch", tone: "amber" },
  { id: "support", label: "Support", tone: "green" },
  { id: "done", label: "Done", tone: "grey" },
  { id: "cancelled", label: "Cancelled", tone: "red" },
] as const satisfies readonly Choice[];

export const partnerStatuses = [
  { id: "active", label: "Active", tone: "green" },
  { id: "paused", label: "Paused", tone: "amber" },
  { id: "ended", label: "Ended", tone: "grey" },
] as const satisfies readonly Choice[];

export const referralStatuses = [
  { id: "pending", label: "Pending", tone: "amber" },
  { id: "approved", label: "Approved", tone: "blue" },
  { id: "paid", label: "Paid", tone: "green" },
  { id: "declined", label: "Declined", tone: "grey" },
] as const satisfies readonly Choice[];

export const partnerRoles: Choice[] = [...partners.roles.map((r) => ({ id: r.id, label: r.name })), { id: "unsure", label: "Not decided" }];
export const serviceOptions: Choice[] = serviceChoices.map((s) => ({ ...s }));

export const labelOf = (list: readonly Choice[], id: string) => list.find((x) => x.id === id)?.label ?? id;
export const idsOf = <T extends readonly { id: string }[]>(list: T) => list.map((x) => x.id) as [T[number]["id"], ...T[number]["id"][]];

/** Dates and money in the dashboard. */
export const timeZone = "Asia/Manila";
export const currency = "PHP";
