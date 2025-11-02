import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

// https://vite.dev/config/
export default defineConfig({
  plugins: [react(), tailwindcss()],
  server: {
    proxy: {
      // اگر API را به این شکل فراخوانی می‌کنید: /api/gemini
      "/api": {
        target: "https://generativelanguage.googleapis.com",
        changeOrigin: true, // این خط برای پروکسی مهم است
        rewrite: (path) => path.replace(/^\/api/, ""),
      },
    },
  },
});
