import type { NextConfig } from "next";
import { publicPolicy } from "./src/lib/csp";

const securityHeaders = [
  { key: "X-Frame-Options", value: "SAMEORIGIN" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=(), payment=(), usb=()" },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
];

const nextConfig: NextConfig = {
  poweredByHeader: false,
  headers: async () => [
    { source: "/:path*", headers: securityHeaders },
    // The development server needs eval and a websocket, so the policy is for production only. src/proxy.ts sets a stricter one for /app.
    ...(process.env.NODE_ENV === "production" ? [{ source: "/((?!app(?:/|$)).*)", headers: [{ key: "Content-Security-Policy", value: publicPolicy }] }] : []),
  ],
  redirects: async () => [{ source: "/admin", destination: "/app/admin", permanent: false }],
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
