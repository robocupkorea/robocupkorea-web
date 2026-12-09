import rehypeRaw from "rehype-raw";
import rehypeSanitize, { defaultSchema } from "rehype-sanitize";
import rehypeStringify from "rehype-stringify";
import remarkGfm from "remark-gfm";
import remarkParse from "remark-parse";
import remarkRehype from "remark-rehype";
import { unified } from "unified";

const escape = (value) =>
  String(value)
    .replaceAll("&", "&amp;")
    .replaceAll('"', "&quot;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;");

/** Expand the three editorial block directives; code fences remain literal. */
export function expandDirectives(markdown) {
  const stack = [];
  let codeFence;
  const result = markdown.split("\n").map((line) => {
    const code = /^\s*(`{3,}|~{3,})/.exec(line);
    if (code) {
      if (!codeFence) codeFence = code[1];
      else if (
        code[1][0] === codeFence[0] &&
        code[1].length >= codeFence.length
      )
        codeFence = undefined;
      return line;
    }
    if (codeFence) return line;
    const open = /^(:{3,})(callout|columns|column)(?: (.*))?$/.exec(line);
    if (open) {
      const tag = open[2] === "callout" ? "aside" : "div";
      stack.push({ fence: open[1], tag });
      let attributes = {};
      if (open[3]) attributes = JSON.parse(open[3]);
      const icon =
        attributes.icon?.type === "emoji"
          ? `<span class="callout-icon" aria-hidden="true">${escape(attributes.icon.emoji)}</span>`
          : "";
      return `<${tag} class="markdown-${open[2]}"${attributes.color ? ` data-color="${escape(attributes.color)}"` : ""}>\n${icon}\n`;
    }
    const close = /^(:{3,})$/.exec(line);
    if (close) {
      const parent = stack.pop();
      if (!parent || parent.fence !== close[1])
        throw new Error("Mismatched Markdown directive");
      return `\n</${parent.tag}>\n`;
    }
    return line;
  });
  if (stack.length) throw new Error("Unclosed Markdown directive");
  return result.join("\n");
}

const schema = {
  ...defaultSchema,
  tagNames: [...defaultSchema.tagNames, "aside", "u"],
  attributes: {
    ...defaultSchema.attributes,
    div: ["className"],
    aside: ["className", "dataColor"],
    span: ["className", "dataColor", "ariaHidden"],
    input: ["type", "checked", "disabled"],
  },
};

export async function renderMarkdown(markdown, resolveLink = (url) => url) {
  const source = expandDirectives(markdown).replace(
    /\]\((content:[^\s)]+)\)/g,
    (_, url) => `](${resolveLink(url)})`,
  );
  const result = await unified()
    .use(remarkParse)
    .use(remarkGfm)
    .use(remarkRehype, { allowDangerousHtml: true })
    .use(rehypeRaw)
    .use(rehypeSanitize, schema)
    .use(rehypeStringify)
    .process(source);
  return String(result);
}
