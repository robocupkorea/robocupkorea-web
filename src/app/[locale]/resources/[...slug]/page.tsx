import { notFound } from "next/navigation";
import { setRequestLocale } from "next-intl/server";

import MarkdownContent from "@/components/MarkdownContent";
import PageContainer from "@/components/PageContainer";
import { entriesOf, primaryPath } from "@/lib/content/site";

type Params = { locale: string; slug: string[] };
export const dynamicParams = false;
function resources(locale: string) {
  return entriesOf("resource").filter(
    (e) => !e.metadata.locale || e.metadata.locale === locale,
  );
}
const segments = (url: string) =>
  url
    .replace(/^\/en(?=\/)/, "")
    .replace(/^\/resources\//, "")
    .split("/");
export function generateStaticParams({
  params,
}: {
  params: { locale: string };
}) {
  return resources(params.locale).map((e) => ({
    slug: segments(primaryPath(e)),
  }));
}
function find(params: Params) {
  return resources(params.locale).find(
    (e) => segments(primaryPath(e)).join("/") === params.slug.join("/"),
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
export default async function ResourcePage({ params }: { params: Params }) {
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
