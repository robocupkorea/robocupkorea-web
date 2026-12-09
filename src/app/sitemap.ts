import { MetadataRoute } from "next";

import { detailEntries, entriesOf, primaryPath } from "@/lib/content/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const paths = new Set<string>();
  for (const locale of ["ko", "en"]) {
    const prefix = locale === "en" ? "/en" : "";
    for (const page of [
      "",
      "/info/about",
      "/info/committee",
      "/info/history",
      "/info/sponsors",
      "/leagues",
      "/events",
      "/notices",
    ])
      paths.add(prefix + page || "/");
  }
  paths.add("/info/learning-centers");
  for (const kind of [
    "notice",
    "event-detail",
    "league-division",
    "resource",
  ] as const) {
    const entries =
      kind === "event-detail" ? detailEntries(kind) : entriesOf(kind);
    for (const entry of entries) paths.add(primaryPath(entry));
  }
  return [...paths].map((path) => ({
    url: `https://robocupkorea.org${path}`,
    changeFrequency: "weekly",
    priority: path === "/" ? 1 : 0.7,
  }));
}
