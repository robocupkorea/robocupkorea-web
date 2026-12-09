import { ArrowDownIcon, DotOutlineIcon } from "@phosphor-icons/react/dist/ssr";
import { getLocale, getMessages, setRequestLocale } from "next-intl/server";

import PageContainer from "@/components/PageContainer";
import ScrollableLeagueSection from "@/components/ScrollableLeagueSection";
import { Link } from "@/i18n/navigation";
import { getLeagues } from "@/lib/content/site";
import { Locale } from "@/lib/content/types";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const { leagues } = await getMessages();

  return {
    title: leagues.meta.title,
    description: leagues.meta.description,
  };
}

export default async function LeaguesPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const locale = (await getLocale()) === "ko" ? Locale.ko : Locale.en;
  const { leagues } = await getMessages();

  // 리그별로 그룹화
  const leaguesData = getLeagues(locale);

  return (
    <PageContainer>
      <header className="bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 py-16 md:px-8 xl:px-20">
          <div className="text-center">
            <h1 className="break-keep text-4xl font-bold text-gray-900">
              {leagues.title}
            </h1>
            <p className="mt-4 break-keep text-lg text-gray-800">
              {leagues.subtitle}
            </p>
          </div>
        </div>
      </header>

      <section className="container mx-auto max-w-7xl px-4 py-16 md:px-8 xl:px-20">
        <div className="mb-16 text-center">
          <h2
            id="overview-heading"
            className="break-keep text-3xl font-bold text-gray-900"
          >
            {leagues.overview.title}
          </h2>
          <p className="mt-4 break-keep text-lg text-gray-700">
            {leagues.overview.description}
          </p>
        </div>

        {/* 리그 목록 */}
        <div className="grid grid-cols-2 gap-2 sm:grid-cols-3 sm:gap-4 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5">
          {leaguesData.map((league) => {
            const divisions = league.divisions;

            return (
              <article
                key={league.id}
                className="border border-gray-200 bg-white p-2.5 sm:p-3 md:p-4"
              >
                <div className="mb-1.5 flex">
                  <Link
                    href={`#${league.slug}`}
                    className="flex cursor-pointer items-center text-gray-800 hover:text-blue-600"
                  >
                    <ArrowDownIcon
                      className="h-3 w-3 md:h-4 md:w-4"
                      weight="bold"
                    />
                    <h3 className="text-sm font-semibold tracking-tighter sm:text-base md:text-lg">
                      {league.name}
                    </h3>
                  </Link>
                </div>
                <ul className="flex flex-col gap-2 md:gap-3">
                  {divisions.map((division) => (
                    <li
                      key={division.id}
                      className="flex items-start gap-0.5 md:gap-1"
                    >
                      <DotOutlineIcon
                        weight="fill"
                        className={[
                          "mt-0.5 sm:mt-1 md:mt-0.5",
                          "h-3 w-3 md:h-4 md:w-4",
                          "shrink-0 text-gray-400",
                        ].join(" ")}
                      />
                      <Link href={`/leagues/${league.slug}/${division.slug}`}>
                        <span
                          className={[
                            "block text-xs sm:text-sm",
                            "leading-tight tracking-tight",
                            "text-gray-500 hover:text-blue-600",
                            "underline decoration-gray-400 underline-offset-2",
                          ].join(" ")}
                        >
                          {division.name}
                        </span>
                      </Link>
                    </li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>
      </section>

      <section className="container mx-auto max-w-7xl py-16">
        <div id="detailed-leagues" className="space-y-16">
          {leaguesData.map((league) => (
            <div id={league.slug} key={league.id} className="scroll-mt-20">
              <ScrollableLeagueSection
                league={league}
                divisions={league.divisions}
              />
            </div>
          ))}
        </div>
      </section>
    </PageContainer>
  );
}
