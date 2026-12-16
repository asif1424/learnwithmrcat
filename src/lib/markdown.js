// Turns a lesson body (Markdown) into HTML.
// Supports: GitHub tables, maths ($$x^2$$ inline, $$ on its own lines for display),
// lesson boxes (:::definition, :::example, :::tip, :::mistake, :::try, :::takeaways, :::formula),
// <details> answers, and figures placed with {{figure:1}}.
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkGfm from "remark-gfm";
import remarkMath from "remark-math";
import remarkDirective from "remark-directive";
import remarkRehype from "remark-rehype";
import rehypeRaw from "rehype-raw";
import rehypeKatex from "rehype-katex";
import rehypeStringify from "rehype-stringify";
import lessonBoxes from "../plugins/lesson-boxes.mjs";

// Wrap tables so wide ones scroll sideways on phones.
function rehypeWrapTables() {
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

const processor = unified()
  .use(remarkParse)
  .use(remarkGfm)
  .use(remarkMath, { singleDollarTextMath: false })
  .use(remarkDirective)
  .use(lessonBoxes)
  .use(remarkRehype, { allowDangerousHtml: true })
  .use(rehypeRaw)
  .use(rehypeKatex)
  .use(rehypeWrapTables)
  .use(rehypeStringify);

const escape = (s = "") => s.replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" })[c]);

function figureHtml(fig) {
  if (!fig?.image) return "";
  const caption = fig.caption ? `<figcaption>${escape(fig.caption)}</figcaption>` : "";
  return `<figure class="lesson-figure"><img src="${escape(fig.image)}" alt="${escape(fig.alt || fig.caption || "")}" loading="lazy" />${caption}</figure>`;
}

export async function renderLesson(body = "", figures = []) {
  const used = new Set();
  // Put each {{figure:N}} on its own paragraph so it becomes a block.
  const withMarkers = body.replace(/\{\{\s*figure\s*:\s*(\d+)\s*\}\}/gi, (_, n) => `\n\n@@FIGURE_${n}@@\n\n`);
  let html = String(await processor.process(withMarkers));
  html = html.replace(/<p>@@FIGURE_(\d+)@@<\/p>/g, (_, n) => {
    const i = Number(n) - 1;
    used.add(i);
    return figureHtml(figures[i]);
  });
  // Figures not placed in the text go at the end.
  const rest = figures.filter((_, i) => !used.has(i)).map(figureHtml).join("");
  return html + rest;
}
