import { defineConfig } from "vitest/config";
import path from "node:path";

export default defineConfig({
  resolve: { alias: { "@": path.resolve(__dirname, ".") } },
  // Inline PostCSS config so Vitest never loads Tailwind's native CSS toolchain.
  css: { postcss: { plugins: [] } },
  test: { dir: "lib", include: ["**/*.test.ts"], environment: "node" },
});
