import path from "path";
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import { devMockPlugin } from "./dev-mock";

const USE_MOCK = process.env.VITE_USE_MOCK === "1";

export default defineConfig({
  plugins: [react(), tailwindcss(), ...(USE_MOCK ? [devMockPlugin()] : [])],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
      lexical: path.resolve(__dirname, "./node_modules/lexical/Lexical.mjs"),
    },
  },
  server: {
    port: 5173,
    // WSL2 /mnt/ drives don't support inotify — fall back to polling so HMR works
    watch: process.cwd().startsWith("/mnt/") ? { usePolling: true, interval: 1000 } : undefined,
    proxy: USE_MOCK ? undefined : {
      "/api": {
        target: "http://localhost:3100",
        ws: true,
      },
    },
  },
});
