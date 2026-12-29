/**
 * Demo submission handler used by every form in the showcases.
 *
 * These are fictional businesses, so by default NOTHING is sent anywhere: the form is validated,
 * the data stays in the browser, and the page says clearly that this is a demonstration.
 *
 * To connect a real backend, set NEXT_PUBLIC_FORM_ENDPOINT before building. Entries are then
 * posted there as JSON: { site, form, data, sentAt }. Any 2xx answer counts as delivered.
 */
export type Delivery = { status: "demo" | "sent" | "error" };

export async function deliver(site: string, form: string, data: Record<string, unknown>): Promise<Delivery> {
  const endpoint = process.env.NEXT_PUBLIC_FORM_ENDPOINT;
  if (!endpoint) {
    await new Promise((done) => setTimeout(done, 700));
    return { status: "demo" };
  }
  try {
    const answer = await fetch(endpoint, {
      method: "POST",
      headers: { "content-type": "application/json" },
      body: JSON.stringify({ site, form, data, sentAt: new Date().toISOString() }),
    });
    return { status: answer.ok ? "sent" : "error" };
  } catch {
    return { status: "error" };
  }
}
