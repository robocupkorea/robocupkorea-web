import assert from "node:assert/strict";

import { loadContent } from "../src/lib/content/index.mjs";

// Run against the static export served with extensionless URLs.
const base = process.argv[2] ?? "http://localhost:3100";
const entries = loadContent();
const expected = new Map();
for (const locale of ["ko", "en"]) {
  const prefix = locale === "en" ? "/en" : "";
  for (const page of [
    "",
    "/events",
    "/leagues",
    "/notices",
    "/info/about",
    "/info/history",
    "/info/committee",
    "/info/sponsors",
    "/resources/tdp-2026",
  ])
    expected.set(prefix + page || "/", 200);
  for (const page of ["soccer", "rescue-line-maze", "simulation", "onstage"])
    expected.set(`${prefix}/resources/tdp-2026/${page}`, 200);
}
expected.set("/info/learning-centers", 200);
for (const entry of entries) {
  const m = entry.metadata;
  if (["internal", "legacy"].includes(m.kind)) continue;
  const status = m.kind === "notice" && m.status !== "Published" ? 404 : 200;
  for (const path of m.legacyPaths ?? []) expected.set(path, status);
}
expected.set("/en/info/learning-centers", 404);
expected.set("/this-page-does-not-exist", 404);
expected.set("/en/notices/40bb8588-54e0-81a0-9c14-c54109c9dd97", 404);
const jobs = [...expected];
const failures = [];
let cursor = 0;
await Promise.all(
  Array.from({ length: 6 }, async () => {
    while (cursor < jobs.length) {
      const [path, status] = jobs[cursor++];
      const response = await fetch(base + path);
      const html = await response.text();
      if (response.status !== status)
        failures.push(`${path}: ${response.status}, expected ${status}`);
      if (status === 200 && !html.includes("<html"))
        failures.push(`${path}: missing document`);
      if (
        status === 200 &&
        !path.includes("/resources/") &&
        html.includes("content:resources/")
      )
        failures.push(`${path}: unresolved content link`);
      if (path === "/") {
        assert.equal((html.match(/<html[ >]/g) ?? []).length, 1);
        assert.match(html, /<html lang="ko">/);
      }
      if (path === "/en") assert.match(html, /<html lang="en">/);
      if (status === 200 && /media\.robocupkorea\.org\/(?!videos\/landing\/intro\.m3u8)|register@robocupkorea\.org/i.test(html))
        failures.push(`${path}: obsolete media host or contact address`);
    }
  }),
);
assert.deepEqual(failures, []);
console.log(
  `Passed ${expected.size} route checks, including drafts, deleted notices, and language boundaries.`,
);
