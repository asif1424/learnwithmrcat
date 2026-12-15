// @ts-check
import { defineConfig } from "astro/config";
import tailwindcss from "@tailwindcss/vite";
import sitemap from "@astrojs/sitemap";
import remarkMath from "remark-math";
import rehypeKatex from "rehype-katex";

// Wrap every Markdown table in <div class="table-wrap"> so wide tables scroll
// sideways on small screens instead of squashing their columns.
function rehypeWrapTables() {
  /** @param {any} node */
  const walk = (node) => {
    if (!node.children) return;
    node.children = node.children.map((child) => {
      walk(child);
      return child.type === "element" && child.tagName === "table"
        ? { type: "element", tagName: "div", properties: { className: ["table-wrap"] }, children: [child] }
        : child;
    });
  };
  return walk;
}

// Change `site` to your real domain once you have one (e.g. https://learnwithmrcat.com)
export default defineConfig({
  site: "https://learnwithmrcat.vercel.app",
  integrations: [sitemap()],
  markdown: {
    // Maths in lessons: $$x^2$$ inline, or $$ on its own lines for a display formula.
    // Single $ stays plain text, so prices like $1,000 are safe.
    remarkPlugins: [[remarkMath, { singleDollarTextMath: false }]],
    rehypePlugins: [rehypeKatex, rehypeWrapTables],
  },
  vite: {
    plugins: [tailwindcss()],
  },
});
