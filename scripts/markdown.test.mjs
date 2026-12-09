import assert from "node:assert/strict";
import test from "node:test";

import { loadContent, resolveBody } from "../src/lib/content/index.mjs";
import { renderMarkdown } from "../src/lib/content/markdown.mjs";

test("GFM tables, numbered lists, checkboxes and formatting survive rendering", async () => {
  const html = await renderMarkdown(
    "1. First\n2. Second\n\n- [x] Done\n\n| Key | Value |\n| --- | --- |\n| **Bold** | <u>Underlined</u> |",
  );
  for (const tag of [
    "<ol>",
    "<table>",
    "<strong>Bold</strong>",
    "<u>Underlined</u>",
    'type="checkbox"',
    "checked",
  ])
    assert.ok(html.includes(tag), tag);
});
test("nested columns and callouts render as blocks and sanitize authored HTML", async () => {
  const html = await renderMarkdown(
    ':::columns\n::::column\n**Left**\n::::\n::::column\nText\n::::\n:::\n\n:::callout {"color":"gray_background","icon":{"type":"emoji","emoji":"💡"}}\nA **tip**\n:::\n\n<script>alert(1)</script><img src="x" onerror="alert(1)"><a href="javascript:alert(1)">bad</a>',
  );
  assert.ok(html.includes('class="markdown-columns"'));
  assert.ok(html.includes("<strong>Left</strong>"));
  assert.ok(html.includes('class="markdown-callout"'));
  assert.ok(html.includes('data-color="gray_background"'));
  assert.ok(html.includes("💡"));
  assert.doesNotMatch(html, /<script|onerror|javascript:/);
});
test("every editorial body renders with local content links resolved", async () => {
  const entries = loadContent();
  for (const entry of entries) {
    const html = await renderMarkdown(resolveBody(entry, entries), (url) => {
      const target = entries.find(
        (e) => e.path === url.slice("content:".length),
      );
      assert.ok(target, `${entry.path}: unresolved ${url}`);
      return "/resolved-content";
    });
    assert.doesNotMatch(
      html,
      /:::columns|:::callout|content:|notion-file-block:\/\//,
      entry.path,
    );
    for (const match of entry.body.matchAll(
      /!\[[^\]]*\]\((https:\/\/media\.robocupkorea\.org\/[^)]+)\)/g,
    ))
      assert.ok(html.includes(match[1]), `${entry.path}: image URL changed`);
  }
});
