import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  server: {
    // Em desenvolvimento, encaminha as chamadas da API para o back-end local
    proxy: { "/api": "http://localhost:3000" },
  },
});
