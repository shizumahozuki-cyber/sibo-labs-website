/** CRM-ready record. Adapters receive exactly this shape. */
export type Inquiry = {
  id: string;
  kind: "project" | "partner";
  receivedAt: string;
  source: { page: string; product: string | null };
  fields: Record<string, string>;
};

export type DeliveryResult =
  | { status: "delivered" }
  /** Development fallback: stored locally, nobody has been notified. */
  | { status: "development" }
  | { status: "not_configured" }
  | { status: "failed" };

export interface InquiryAdapter { name: string; deliver(inquiry: Inquiry): Promise<DeliveryResult> }
