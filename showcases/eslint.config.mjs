import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  { rules: { "@next/next/no-img-element": "off", "@next/next/no-html-link-for-pages": "off" } },
  {
    // Real-time scenes read and write plain objects every frame, on purpose: going through React state would re-render 60 times a second.
    files: ["**/*-scene.tsx", "vantor-automotive/src/components/stage/**", "vantor-automotive/src/components/home/film.tsx", "vantor-automotive/src/components/{configurator,light-room,power-view}.tsx"],
    rules: { "react-hooks/immutability": "off" },
  },
  globalIgnores(["**/.next/**", "**/out/**", "dist/**", "preview/**", "**/next-env.d.ts", "tools/**"]),
]);
