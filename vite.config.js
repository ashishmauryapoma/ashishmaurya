import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { resolve } from "path";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    target: "es2020",
    sourcemap: false,
    chunkSizeWarningLimit: 700,
    rollupOptions: {
      // Register aurex.html as a second entry so Vite emits it to dist/
      // with the same hashed asset references as index.html.
      input: {
        main: resolve(import.meta.dirname, "index.html"),
        aurex: resolve(import.meta.dirname, "aurex.html"),
        svara: resolve(import.meta.dirname, "svara.html"),
      },
      output: {
        // Split heavy vendor libraries into their own cacheable chunks.
        manualChunks(id) {
          if (!id.includes("node_modules")) return undefined;
          if (id.includes("framer-motion") || id.includes("/motion-")) return "motion";
          if (id.includes("react")) return "vendor";
          return undefined;
        },
      },
    },
  },
});
