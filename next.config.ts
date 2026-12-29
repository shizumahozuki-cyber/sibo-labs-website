import type { NextConfig } from "next";

const nextConfig: NextConfig = {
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
