import { cache } from "react";

import { type ContentEntry, loadContent, resolveBody } from "./index.mjs";
import type {
  Event,
  EventDetail,
  League,
  LeagueDivision,
  LearningCenter,
  Locale,
} from "./types";

export const getEntries = cache(() => loadContent());
const str = (value: unknown) => (typeof value === "string" ? value : "");
const optional = (value: unknown) => (typeof value === "string" ? value : null);
const normal = (value: string) =>
  /^[0-9a-f]{32}$|^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}$/i.test(
    value,
  )
    ? value.replaceAll("-", "").toLowerCase()
    : value;
export function isPublic(entry: ContentEntry) {
  const m = entry.metadata;
  if (["internal", "legacy"].includes(m.kind)) return false;
  if (m.kind === "notice") return m.status === "Published";
  return m.published !== false;
}
export function entriesOf(
  kind: ContentEntry["metadata"]["kind"],
  locale?: string,
) {
  return getEntries().filter(
    (e) =>
      e.metadata.kind === kind &&
      isPublic(e) &&
      (!locale || e.metadata.locale === locale),
  );
}
export function primaryPath(entry: ContentEntry): string {
  const m = entry.metadata;
  const legacy = Array.isArray(m.legacyPaths) ? m.legacyPaths[0] : null;
  if (typeof legacy === "string") return legacy;
  const prefix = m.locale === "en" ? "/en" : "";
  if (m.kind === "notice") return `${prefix}/notices/${m.id}`;
  if (m.kind === "event-detail") return `${prefix}/events/${m.event}`;
  if (m.kind === "league-division")
    return `${prefix}/leagues/${m.league}/${m.slug}`;
  if (m.kind === "resource")
    return `${prefix}/resources/${entry.path
      .replace(/^resources\//, "")
      .replace(/\.md$/, "")
      .replace(/\.(ko|en)$/, "")
      .replace(/\/index$/, "")}`;
  throw new Error(`No public URL for ${entry.path}`);
}
export function routeId(entry: ContentEntry) {
  return primaryPath(entry).split("/").pop()!;
}
export function findDetail(
  kind: "notice" | "event-detail",
  id: string,
  locale: string,
) {
  return detailEntries(kind, locale).find((e) =>
    [e.metadata.id, e.metadata.notionId, routeId(e)].some(
      (value) => typeof value === "string" && normal(value) === normal(id),
    ),
  );
}
export function detailIds(kind: "notice" | "event-detail", locale: string) {
  return [
    ...new Set(
      detailEntries(kind, locale).flatMap((e) => {
        const ids = [routeId(e), e.metadata.id];
        if (typeof e.metadata.notionId === "string") {
          const id = normal(e.metadata.notionId);
          ids.push(
            id,
            `${id.slice(0, 8)}-${id.slice(8, 12)}-${id.slice(12, 16)}-${id.slice(16, 20)}-${id.slice(20)}`,
          );
        }
        return ids;
      }),
    ),
  ];
}
export function bodyFor(entry: ContentEntry) {
  let current = entry;
  const seen = new Set<string>();
  while (current.metadata.bodyRef) {
    if (seen.has(current.path))
      throw new Error(`Circular bodyRef: ${current.path}`);
    seen.add(current.path);
    const target = getEntries().find(
      (e) => e.path === current.metadata.bodyRef,
    );
    if (!target || !isPublic(target))
      throw new Error(`Unavailable bodyRef: ${current.path}`);
    current = target;
  }
  return resolveBody(current, getEntries());
}
export function getEvents(locale: string) {
  const events = entriesOf("event").map((e) => {
    const m = e.metadata;
    const event: Event = {
      id: m.id,
      slug: m.id,
      year: str(m.year),
      dateStart: new Date(str(m.dateStart)),
      dateEnd: new Date(str(m.dateEnd)),
      registrationStart: m.registrationStart
        ? new Date(str(m.registrationStart))
        : null,
      registrationEnd: m.registrationEnd
        ? new Date(str(m.registrationEnd))
        : null,
    };
    const details: EventDetail[] = entriesOf("event-detail", locale)
      .filter((d) => d.metadata.event === m.id)
      .map((d) => ({
        id: `${m.id}:${locale}`,
        locale: locale as Locale,
        title: d.metadata.title!,
        location: optional(d.metadata.location),
        address: optional(d.metadata.address),
        posterImageUrl: optional(d.metadata.poster),
        slug: routeId(d),
        showInMain: d.metadata.showInMain === true,
        showInEvents: d.metadata.showInEvents === true,
      }));
    return { ...event, details };
  });
  return events.sort((a, b) => b.dateStart.getTime() - a.dateStart.getTime());
}
export function getEventDetails(locale: string) {
  return getEvents(locale).flatMap((event) =>
    event.details.map((detail) => ({ ...detail, event })),
  );
}
export function getLeagues(locale: string) {
  return entriesOf("league")
    .sort((a, b) => Number(a.metadata.order) - Number(b.metadata.order))
    .map((e) => {
      const league: League = {
        id: e.metadata.id,
        slug: e.metadata.id,
        name: e.metadata.title!,
      };
      const divisions: LeagueDivision[] = entriesOf("league-division", locale)
        .filter((d) => d.metadata.league === league.id)
        .sort((a, b) => Number(a.metadata.order) - Number(b.metadata.order))
        .map((d) => ({
          id: `${d.metadata.id}:${locale}`,
          slug: str(d.metadata.slug),
          locale: locale as Locale,
          name: d.metadata.title!,
          imageUrl: optional(d.metadata.image),
        }));
      return { ...league, divisions };
    });
}
export function getLeagueDivisions(locale: string) {
  return getLeagues(locale).flatMap((league) =>
    league.divisions.map((division) => ({ ...division, league })),
  );
}
export function getNotices(locale: string) {
  return entriesOf("notice", locale)
    .map((e) => ({
      id: routeId(e),
      title: e.metadata.title!,
      date: str(e.metadata.date),
      type: optional(e.metadata.type),
    }))
    .sort((a, b) => b.date.localeCompare(a.date));
}
export function getLearningCenters(): LearningCenter[] {
  return entriesOf("learning-center")
    .map((e) => ({
      id: e.metadata.id,
      alias: str(e.metadata.alias),
      name: e.metadata.title!,
      address: str(e.metadata.address),
      latitude:
        typeof e.metadata.latitude === "number" ? e.metadata.latitude : null,
      longitude:
        typeof e.metadata.longitude === "number" ? e.metadata.longitude : null,
    }))
    .sort((a, b) => a.alias.localeCompare(b.alias, "ko"));
}

/** Keep history-only records in timelines without creating empty public pages. */
export function detailEntries(
  kind: "notice" | "event-detail",
  locale?: string,
) {
  return entriesOf(kind, locale).filter(
    (entry) =>
      kind !== "event-detail" ||
      entry.metadata.showInEvents === true ||
      entry.metadata.showInMain === true ||
      Boolean(bodyFor(entry).trim()),
  );
}
