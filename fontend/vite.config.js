import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  server: {
    proxy: {
      // ❌ FIXED: changed `api` → `"/api"`
      // ✅ Now all requests starting with /api will go to backend
      "/api": "http://localhost:4000",
    },
  },
  plugins: [react()],
});
