import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  base: "/",
  plugins: [react()],
  // Shown in the footer as "Last updated" — refreshed on every build/deploy.
  define: { __BUILD_DATE__: JSON.stringify(new Date().toISOString()) },
  build: { chunkSizeWarningLimit: 900 },
});
