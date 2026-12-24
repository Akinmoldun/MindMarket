import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig } from "vite";

/* Preview hostnames come from the per-process env value, never from this file. */
const env = (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env ?? {};
const previewHosts = (env.__VITE_ADDITIONAL_SERVER_ALLOWED_HOSTS ?? "")
  .split(",")
  .map((host) => host.trim())
  .filter(Boolean);
const allowedHosts = previewHosts.length > 0 ? previewHosts : undefined;

export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts,
  },
  preview: {
    host: "0.0.0.0",
    port: 3000,
    allowedHosts,
  },
  build: {
    chunkSizeWarningLimit: 600,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("@rive-app")) return "rive";
          if (id.includes("framer-motion") || id.includes("motion-dom") || id.includes("motion-utils")) return "motion";
          if (id.includes("react-dom") || id.includes("/react/") || id.includes("/scheduler/")) return "react";
          if (id.includes("lenis")) return "lenis";
          return "vendor";
        },
      },
    },
  },
});
