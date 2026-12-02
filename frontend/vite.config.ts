import tailwindcss from "@tailwindcss/vite";
import react from "@vitejs/plugin-react";
import { defineConfig, loadEnv } from "vite";

// In development every request to /api is forwarded to the FastAPI server.
// The browser therefore talks to one origin only, so the httpOnly refresh cookie just works.
// Production: VITE_ASSET_BASE makes the built JS/CSS load from a CDN (jsDelivr, mirroring the /site folder of our public
// GitHub repo) instead of Firebase Hosting, which was measured at about 1 KB/s on some networks. Unset = normal "/".
export default defineConfig(({ mode }) => ({
  base: loadEnv(mode, ".", "VITE_").VITE_ASSET_BASE || "/",
  plugins: [react(), tailwindcss()],
  server: {
    port: 5173,
    proxy: {
      "/api": { target: "http://localhost:8000", changeOrigin: true },
    },
  },
}));
