import { defineConfig } from "vite";
export default defineConfig({
  optimizeDeps: { include: ["react/jsx-runtime", "react/jsx-dev-runtime"] },
  build: {
    rollupOptions: {
      output: {
        manualChunks(id) {
          if (id.includes("three.core")) return "geometry";
        },
      },
    },
  },
});
