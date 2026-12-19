import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub repository name: E-Commerce_Shop_Nova
export default defineConfig({
  plugins: [react()],
  base: "/E-Commerce_Shop_Nova/",
});