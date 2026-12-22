import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Relative base: the build works from any folder or host.
// Output goes to docs/, which GitHub Pages can serve directly from the branch.
// Not minified, so the published page stays readable and reviewable.
export default defineConfig({
  base: "./",
  plugins: [react()],
  build: { outDir: "docs", minify: false, assetsDir: "assets", rollupOptions: { output: { entryFileNames: "assets/app.js", assetFileNames: "assets/[name][extname]" } } },
});
