/** Planned modules for the authenticated platform. These are labels only, no data. */
export const portals = {
  client: { name: "Client portal", modules: ["Dashboard", "Active projects", "Project milestones", "Files and deliverables", "Invoices", "Support requests", "Account settings"] },
  partner: { name: "Partner portal", modules: ["Dashboard", "Leads", "Deal registration", "Customers", "Sales pipeline", "Commission tracking", "Team performance", "Partner Academy", "Marketing materials", "Account settings"] },
  admin: { name: "Admin portal", modules: ["Overview dashboard", "Client management", "Project management", "Partner management", "Lead management", "Commission management", "Revenue reporting", "Support management", "Website content management"] },
} as const;
export type PortalId = keyof typeof portals;
