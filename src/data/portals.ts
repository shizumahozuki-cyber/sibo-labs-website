/** Planned modules for the client and partner portals. These are labels only, no data. The admin dashboard is in src/app/app/admin. */
export const portals = {
  client: { name: "Client portal", modules: ["Dashboard", "Active projects", "Project milestones", "Files and deliverables", "Invoices", "Support requests", "Account settings"] },
  partner: { name: "Partner portal", modules: ["Dashboard", "Leads", "Deal registration", "Customers", "Sales pipeline", "Commission tracking", "Team performance", "Partner Academy", "Marketing materials", "Account settings"] },
} as const;
export type PortalId = keyof typeof portals;
