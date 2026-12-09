import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import MarkdownContent from "@/components/MarkdownContent";
import PageContainer from "@/components/PageContainer";
import { detailIds, findDetail, primaryPath } from "@/lib/content/site";

export const dynamicParams = false;
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return detailIds("event-detail", params.locale).map((id) => ({ id }));
}
export function generateMetadata({
  params,
}: {
  params: { locale: string; id: string };
}) {
  setRequestLocale(params.locale);
  const entry = findDetail("event-detail", params.id, params.locale);
  return entry
    ? {
        title: entry.metadata.title,
        alternates: {
          canonical: `https://robocupkorea.org${primaryPath(entry)}`,
        },
      }
    : {};
}
export default async function DetailPage({
  params,
}: {
  params: { locale: string; id: string };
}) {
  setRequestLocale(params.locale);
  const entry = findDetail("event-detail", params.id, params.locale);
  if (!entry) notFound();
  return (
    <PageContainer>
      <section className="container mx-auto max-w-7xl px-4 py-4 md:px-8 xl:px-20">
        <MarkdownContent entry={entry} />
      </section>
    </PageContainer>
  );
}
