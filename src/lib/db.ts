import "server-only";
import { getDatabase } from "@netlify/database";

let client: ReturnType<typeof getDatabase> | undefined;

/** True on Netlify, and locally when NETLIFY_DB_URL points to a development database. */
export const hasDatabase = () => Boolean(process.env.NETLIFY_DB_URL);

/** One shared connection pool per server instance. Always pass values as ${parameters}, never as text. */
export const db = () => (client ??= getDatabase());

/** Postgres error code, also when the driver wraps the original error. */
export function errorCode(e: unknown): string | undefined {
  if (typeof e !== "object" || e === null) return undefined;
  const { code, cause } = e as { code?: unknown; cause?: unknown };
  return typeof code === "string" ? code : errorCode(cause);
}
