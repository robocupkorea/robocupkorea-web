import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import MarkdownContent from "@/components/MarkdownContent";
import PageContainer from "@/components/PageContainer";
import { entriesOf, primaryPath } from "@/lib/content/site";

type Params = {
  locale: string;
  leagueSlug: string;
  leagueDivisionSlug: string;
};
export const dynamicParams = false;
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return entriesOf("league-division", params.locale).map((e) => ({
    leagueSlug: e.metadata.league,
    leagueDivisionSlug: e.metadata.slug,
  }));
}
function find(params: Params) {
  return entriesOf("league-division", params.locale).find(
    (e) =>
      e.metadata.league === params.leagueSlug &&
      e.metadata.slug === params.leagueDivisionSlug,
  );
}
export function generateMetadata({ params }: { params: Params }) {
  setRequestLocale(params.locale);
  const entry = find(params);
  return entry
    ? {
        title: entry.metadata.title,
        alternates: {
          canonical: `https://robocupkorea.org${primaryPath(entry)}`,
        },
      }
    : {};
}
export default async function LeagueDivisionPage({
  params,
}: {
  params: Params;
}) {
  setRequestLocale(params.locale);
  const entry = find(params);
  if (!entry) notFound();
  return (
    <PageContainer>
      <section className="container mx-auto max-w-7xl px-4 py-4 md:px-8 xl:px-20">
        <MarkdownContent entry={entry} />
      </section>
    </PageContainer>
  );
}
