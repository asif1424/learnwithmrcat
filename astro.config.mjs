// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";

// Change `site` to your real domain once you have one (e.g. https://learnwithmrcat.com)
export default defineConfig({
  site: "https://learnwithmrcat.vercel.app",
  integrations: [sitemap()],
  vite: {
    plugins: [tailwindcss()],
  },
});
