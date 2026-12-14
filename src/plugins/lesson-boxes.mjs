// Turns ":::tip" style blocks in lessons into styled boxes.
// Usage in Markdown:
//   :::definition[Prime number]
//   A whole number greater than 1 with exactly two factors.
//   :::
// Available boxes: definition, example, tip, mistake, try, takeaways, formula
import { visit } from "unist-util-visit";

const TITLES = {
  definition: "Definition",
  example: "Worked example",
  tip: "Mr Cat's tip",
  mistake: "Common mistake",
  try: "Try it yourself",
  takeaways: "Key takeaways",
  formula: "Formula",
};

const textOf = (node) =>
  node.value ?? (node.children ?? []).map(textOf).join("");

export default function lessonBoxes() {
  return (tree) => {
    visit(tree, (node, index, parent) => {
      if (node.type === "containerDirective" && TITLES[node.name]) {
        const first = node.children[0];
        const titleChildren = [
          { type: "text", value: TITLES[node.name], data: { hName: "span", hProperties: { className: ["box-kind"] } } },
        ];
        if (first?.data?.directiveLabel) {
          // Keep the label's own nodes so maths like $\mathbb{N}$ still renders.
          titleChildren.push({ type: "emphasis", data: { hName: "span", hProperties: { className: ["box-label"] } }, children: first.children });
          node.children.shift();
        }
        node.data = { hName: "div", hProperties: { className: ["box", `box-${node.name}`] } };
        node.children.unshift({
          type: "paragraph",
          data: { hName: "p", hProperties: { className: ["box-title"] } },
          children: titleChildren,
        });
        return;
      }
      // Anything that only looks like a directive (e.g. a ratio "3:4") is turned back into text.
      if ((node.type === "textDirective" || node.type === "leafDirective") && parent && index != null) {
        const text = ":" + node.name + (node.children?.length ? `[${textOf(node)}]` : "");
        parent.children[index] = node.type === "textDirective"
          ? { type: "text", value: text }
          : { type: "paragraph", children: [{ type: "text", value: text }] };
      }
    });
  };
}
