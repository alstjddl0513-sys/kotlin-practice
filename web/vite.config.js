import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// GitHub Pages 주소가 https://<아이디>.github.io/kotlin-practice/ 라서 base 를 맞춰 둬요.
export default defineConfig({
  base: "/kotlin-practice/",
  plugins: [react()],
});
