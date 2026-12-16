// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import react from "@astrojs/react";
import keystatic from "@keystatic/astro";
import vercel from "@astrojs/vercel";

// Lessons are rendered by src/lib/markdown.js (maths, lesson boxes, tables, figures).
// The admin (Keystatic) lives at /keystatic.
// Change `site` to your real domain once you have one (e.g. https://learnwithmrcat.com)
export default defineConfig({
  site: "https://learnwithmrcat.vercel.app",
  adapter: vercel(),
  integrations: [react(), keystatic(), sitemap({ filter: (page) => !page.includes("/keystatic") })],
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: [".app.github.dev"] },
  },
});
