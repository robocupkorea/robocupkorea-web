export function expandDirectives(markdown: string): string;
export function renderMarkdown(
  markdown: string,
  resolveLink?: (url: string) => string,
): Promise<string>;
