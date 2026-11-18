import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTypescript from "eslint-config-next/typescript";

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores(["legacy-static/**", "next-env.d.ts", ".next/**", "node_modules/**", "coverage/**", "playwright-report/**", "test-results/**"])
]);
