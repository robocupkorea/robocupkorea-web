import { type ContentEntry } from "@/lib/content/index.mjs";
import { renderMarkdown } from "@/lib/content/markdown.mjs";
import { bodyFor, getEntries, isPublic, primaryPath } from "@/lib/content/site";

export default async function MarkdownContent({
  entry,
}: {
  entry: ContentEntry;
}) {
  const body = bodyFor(entry);
  const html = await renderMarkdown(body, (url) => {
    const target = getEntries().find(
      (e) => e.path === url.slice("content:".length),
    );
    if (!target || !isPublic(target))
      throw new Error(`Unpublished content link in ${entry.path}: ${url}`);
    return primaryPath(target);
  });
  if (!body.trim())
    return (
      <article className="markdown-content prose prose-gray max-w-none py-6">
        <h1>{entry.metadata.title}</h1>
      </article>
    );
  return (
    <article
      className="markdown-content prose prose-gray max-w-none py-6"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
