/** Opens a page with a full load. Needed after signing in or out, so that the server sees the changed session cookie. */
export function openPage(path: string) {
  window.location.href = new URL(path, window.location.origin).href;
}
