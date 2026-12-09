import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { loadContent, resolveBody } from "../src/lib/content/index.mjs";

const required = {
  event: ["year", "dateStart", "dateEnd"],
  "event-detail": ["locale", "title", "event", "showInEvents", "showInMain"],
  league: ["title", "order"],
  "league-division": ["locale", "title", "league", "slug", "order"],
  notice: ["locale", "title", "status"],
  "learning-center": ["locale", "title", "alias", "address"],
  resource: ["title", "published"],
  legacy: ["title", "published"],
  internal: ["title", "published"],
};

export function validateContent(
  entries,
  publicRoot = path.join(process.cwd(), "public"),
) {
  const errors = [];
  const keys = new Set();
  const routes = new Set();
  const paths = new Set(entries.map((entry) => entry.path));
  const events = new Set(
    entries
      .filter((entry) => entry.metadata.kind === "event")
      .map((entry) => entry.metadata.id),
  );
  const leagues = new Set(
    entries
      .filter((entry) => entry.metadata.kind === "league")
      .map((entry) => entry.metadata.id),
  );
  for (const entry of entries) {
    const meta = entry.metadata;
    const fail = (message) => errors.push(`${entry.path}: ${message}`);
    if (!required[meta.kind]) {
      fail(`unknown kind: ${meta.kind}`);
      continue;
    }
    for (const field of ["id", ...required[meta.kind]]) {
      if (meta[field] == null || meta[field] === "") fail(`missing ${field}`);
    }
    if (typeof meta.id !== "string") fail("id must be a string");
    if (meta.locale != null && !["ko", "en"].includes(meta.locale))
      fail("locale must be ko or en");
    const key = `${meta.kind}:${meta.id}:${meta.locale ?? ""}`;
    if (keys.has(key)) fail(`duplicate identity ${key}`);
    keys.add(key);
    if (meta.kind === "event-detail" && !events.has(meta.event))
      fail(`missing event ${meta.event}`);
    if (meta.kind === "league-division" && !leagues.has(meta.league))
      fail(`missing league ${meta.league}`);
    if (
      meta.kind === "notice" &&
      !["Draft", "Published", "Deleted"].includes(meta.status)
    )
      fail("invalid notice status");
    for (const field of ["showInEvents", "showInMain", "published"]) {
      if (field in meta && typeof meta[field] !== "boolean")
        fail(`${field} must be boolean`);
    }
    for (const field of ["latitude", "longitude"]) {
      if (
        meta[field] != null &&
        (typeof meta[field] !== "number" || !Number.isFinite(meta[field]))
      )
        fail(`${field} must be a number or null`);
    }
    for (const field of [
      "dateStart",
      "dateEnd",
      "registrationStart",
      "registrationEnd",
      "date",
    ]) {
      if (
        meta[field] != null &&
        (typeof meta[field] !== "string" ||
          !Number.isFinite(Date.parse(meta[field])))
      )
        fail(`invalid ${field}`);
    }
    for (const [start, end] of [
      ["dateStart", "dateEnd"],
      ["registrationStart", "registrationEnd"],
    ]) {
      if (
        meta[start] &&
        meta[end] &&
        Date.parse(meta[start]) > Date.parse(meta[end])
      )
        fail(`${end} precedes ${start}`);
    }
    if (meta.bodyRef && entry.body)
      fail("bodyRef and inline body cannot both be set");
    try {
      resolveBody(entry, entries);
    } catch (error) {
      fail(error.message);
    }
    if (meta.legacyPaths != null && !Array.isArray(meta.legacyPaths))
      fail("legacyPaths must be an array");
    else
      for (const route of meta.legacyPaths ?? []) {
        if (typeof route !== "string" || !route.startsWith("/"))
          fail("invalid legacy path");
        if (routes.has(route)) fail(`duplicate legacy path ${route}`);
        routes.add(route);
      }
    for (const match of entry.body.matchAll(/\]\(content:([^\s)]+)\)/g)) {
      if (!paths.has(match[1])) fail(`missing content link ${match[1]}`);
    }
    for (const match of entry.body.matchAll(
      /\]\((\/content-attachments\/[^\s)]+)\)/g,
    )) {
      if (!fs.existsSync(path.join(publicRoot, match[1])))
        fail(`missing local attachment ${match[1]}`);
    }
    if (/notion-file-block:\/\/|prod-files-secure\.s3/.test(entry.body))
      fail("unresolved or expiring Notion file URL");
    const fences = [];
    for (const line of entry.body.split("\n")) {
      const open = /^(:{3,})(callout|columns|column)(?: |$)/.exec(line);
      const close = /^(:{3,})$/.exec(line);
      if (open) fences.push(open[1]);
      else if (close && fences.pop() !== close[1])
        fail("mismatched block directive");
    }
    if (fences.length) fail("unclosed block directive");
  }
  return errors;
}

if (
  process.argv[1] &&
  fileURLToPath(import.meta.url) === path.resolve(process.argv[1])
) {
  try {
    const entries = loadContent();
    const errors = validateContent(entries);
    if (errors.length) throw new Error(errors.join("\n"));
    const counts = {};
    for (const { metadata } of entries)
      counts[metadata.kind] = (counts[metadata.kind] ?? 0) + 1;
    console.log(
      JSON.stringify({ files: entries.length, counts, errors: 0 }, null, 2),
    );
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}
