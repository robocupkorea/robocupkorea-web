export type ContentKind =
  | "event"
  | "event-detail"
  | "league"
  | "league-division"
  | "notice"
  | "learning-center"
  | "resource"
  | "legacy"
  | "internal";
export interface ContentEntry {
  path: string;
  metadata: Record<string, unknown> & {
    kind: ContentKind;
    id: string;
    title?: string;
    locale?: "ko" | "en" | null;
    bodyRef?: string;
  };
  body: string;
}
export const CONTENT_ROOT: string;
export function loadContent(root?: string): ContentEntry[];
export function resolveBody(
  entry: ContentEntry,
  entries: ContentEntry[],
): string;
