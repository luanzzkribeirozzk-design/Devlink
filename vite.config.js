import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
  build: {
    // Minifica e remove sourcemaps do build de produção.
    // Isso NÃO torna o código "invisível" (JS de front-end sempre pode
    // ser lido no navegador), só dificulta a leitura casual.
    sourcemap: false,
    minify: "esbuild"
  }
});
