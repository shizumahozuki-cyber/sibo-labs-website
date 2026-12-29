import type { NextConfig } from "next";

/**
 * What a page may load, and who may embed it. Everything comes from this domain.
 * Prerendered pages contain inline scripts, so those stay allowed. "wasm" and "blob" are for the 3D models,
 * and app.netlify.com is the form inside Netlify's badge. Add a host here before using an outside service.
 * Keep the copy for /showcases/* in netlify.toml the same: Netlify serves that folder without Next.js.
 */
const contentSecurityPolicy = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' 'wasm-unsafe-eval'",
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

const securityHeaders = [
  // The development server needs eval and a websocket, so the policy is for production only.
  ...(process.env.NODE_ENV === "production" ? [{ key: "Content-Security-Policy", value: contentSecurityPolicy }] : []),
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
  // public/showcases holds finished static sites. Netlify serves their folders itself; other hosts need this.
  rewrites: async () => [{ source: "/showcases", destination: "/showcases/index.html" }, { source: "/showcases/:path*", destination: "/showcases/:path*/index.html" }],
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
