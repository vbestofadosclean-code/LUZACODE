import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  publicDir: false,
  base: "./",
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    open: false
  },
  build: {
    outDir: "dist",
    assetsDir: "assets",
    emptyOutDir: true,
    sourcemap: false,
    target: "es2022"
  },
  clearScreen: false
});
