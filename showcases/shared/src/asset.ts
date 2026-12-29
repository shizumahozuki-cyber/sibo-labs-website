const BASE = process.env.NEXT_PUBLIC_BASE_PATH ?? "";

/** Path to a file in this site's /public folder, correct under any base path. */
export function asset(path: string) {
  return `${BASE}${path}`;
}
