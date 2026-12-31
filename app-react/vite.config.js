import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
/* مخرجات البناء بتروح جوّه التطبيق نفسه في english/app/ —
   نفس مجلد النشر (GitHub Pages) من غير أي تغيير في البايبلاين. */
export default defineConfig({
  plugins: [react()],
  base: "./app/",
  build: {
    outDir: "../english/app",
    emptyOutDir: true,
    assetsDir: "assets",
    manifest: true,
    rollupOptions: { input: "src/boot.jsx" }
  }
});
