import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// Vite is used as a local development server in this phase.
// The current production HTML and its ordered classic scripts stay unchanged.
export default defineConfig({
  plugins: [react()],
  publicDir: false,
  server: {
    host: "127.0.0.1",
    port: 5173,
    strictPort: true,
    open: false
  },
  clearScreen: false
});
