/**
 * What a page may load, and who may embed it. Everything comes from this domain. "wasm" and "blob" are for the
 * 3D models, and app.netlify.com is the form inside Netlify's badge. Add a host here before using an outside service.
 * netlify.toml repeats the public version for /showcases/*, which Netlify serves without Next.js.
 */
export const contentSecurityPolicy = (scripts: string) => [
  "default-src 'self'",
  `script-src 'self' ${scripts}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob:",
  "font-src 'self' data:",
  "connect-src 'self' blob:",
  "worker-src 'self' blob:",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self' https://app.netlify.com",
  "frame-ancestors 'self'",
].join("; ");

/** Public pages are prerendered with inline scripts, so those have to stay allowed there. */
export const publicPolicy = contentSecurityPolicy("'unsafe-inline' 'wasm-unsafe-eval'");
