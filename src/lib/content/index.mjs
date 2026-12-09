import fs from "node:fs";
import path from "node:path";

import { parseDocument } from "yaml";

export const CONTENT_ROOT = path.resolve(process.env.CONTENT_ROOT || "content");

/** Read editorial Markdown only. Archives, DBs and network APIs are never read. */
export function loadContent(root = CONTENT_ROOT) {
  const entries = [];
  function visit(directory) {
    for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
      const absolute = path.join(directory, item.name);
      if (item.isDirectory()) visit(absolute);
      else if (item.name.endsWith(".md") && item.name !== "README.md") {
        const source = fs.readFileSync(absolute, "utf8");
        const match = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
        if (!match) throw new Error(`${absolute}: frontmatter is missing`);
        const document = parseDocument(match[1], { uniqueKeys: true });
        if (document.errors.length)
          throw new Error(`${absolute}: ${document.errors[0].message}`);
        const metadata = document.toJS();
        if (
          !metadata ||
          typeof metadata !== "object" ||
          Array.isArray(metadata)
        ) {
          throw new Error(`${absolute}: frontmatter must be an object`);
        }
        entries.push({
          path: path.relative(root, absolute).split(path.sep).join("/"),
          metadata,
          body: source.slice(match[0].length).trim(),
        });
      }
    }
  }
  visit(root);
  return entries.sort((a, b) => a.path.localeCompare(b.path));
}

/** bodyRef is a content-root-relative Markdown path, never a URL. */
export function resolveBody(entry, entries) {
  const byPath = new Map(entries.map((item) => [item.path, item]));
  const seen = new Set();
  let current = entry;
  while (current.metadata.bodyRef) {
    if (seen.has(current.path)) throw new Error(`${entry.path}: bodyRef cycle`);
    seen.add(current.path);
    const target = current.metadata.bodyRef;
    if (
      typeof target !== "string" ||
      target.startsWith("/") ||
      target.split("/").includes("..")
    ) {
      throw new Error(`${current.path}: invalid bodyRef`);
    }
    current = byPath.get(target);
    if (!current)
      throw new Error(`${entry.path}: bodyRef target is missing: ${target}`);
  }
  return current.body;
}
