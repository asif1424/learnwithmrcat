// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import rehypeKatex from "rehype-katex";
import { unified } from "@astrojs/markdown-remark";
import lessonBoxes from "./src/plugins/lesson-boxes.mjs";

// Change `site` to your real domain once you have one (e.g. https://learnwithmrcat.com)
export default defineConfig({
  site: "https://learnwithmrcat.vercel.app",
  integrations: [sitemap()],
  // Lessons support maths ($x^2$) and boxes (:::tip … :::)
  markdown: {
    processor: unified({
      remarkPlugins: [remarkMath, remarkDirective, lessonBoxes],
      rehypePlugins: [rehypeKatex],
    }),
  },
  vite: {
    plugins: [tailwindcss()],
    server: { allowedHosts: [".app.github.dev"] },
  },
});
