import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tsconfigPaths from "vite-tsconfig-paths";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
  plugins: [react(), tsconfigPaths(), tailwindcss()],
  build: {
    outDir: "dist",
    chunkSizeWarningLimit: 800,
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (!id.includes("node_modules")) {
            return undefined;
          }

          if (id.includes("react") || id.includes("react-dom") || id.includes("scheduler")) {
            return "react-vendor";
          }

          if (id.includes("@radix-ui") || id.includes("lucide-react") || id.includes("cmdk") || id.includes("sonner") || id.includes("tailwindcss")) {
            return "ui-vendor";
          }

          if (id.includes("recharts") || id.includes("framer-motion") || id.includes("date-fns") || id.includes("react-day-picker")) {
            return "visualization";
          }

          if (id.includes("react-router-dom") || id.includes("zustand") || id.includes("zod")) {
            return "framework-vendor";
          }

          return "vendor";
        },
      },
    },
  },
});
