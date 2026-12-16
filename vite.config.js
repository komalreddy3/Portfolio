import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { copyFileSync } from "node:fs";
import { resolve } from "node:path";

// Pages has no SPA routing, so 404.html = index.html
const spaFallback = () => ({
  name: "spa-404-fallback",
  closeBundle() {
    const out = resolve("dist");
    copyFileSync(resolve(out, "index.html"), resolve(out, "404.html"));
  },
});

// preload the headline font
const preloadHeadlineFont = () => ({
  name: "preload-headline-font",
  transformIndexHtml: {
    order: "post",
    handler(html, ctx) {
      const file = Object.keys(ctx.bundle || {}).find((f) => /instrument-serif-latin-400-normal.*\.woff2$/.test(f));
      if (!file) return html;
      return html.replace("</title>", `</title>\n    <link rel="preload" href="/${file}" as="font" type="font/woff2" crossorigin />`);
    },
  },
});

export default defineConfig({
  base: "/",
  plugins: [react(), spaFallback(), preloadHeadlineFont()],
  build: { target: "es2022" },
});
