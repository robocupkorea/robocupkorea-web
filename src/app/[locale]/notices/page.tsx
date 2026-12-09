import {
  FileIcon,
  MegaphoneIcon,
  TicketIcon,
} from "@phosphor-icons/react/dist/ssr";
import { getLocale, getMessages, setRequestLocale } from "next-intl/server";

import { NewNoticeDot } from "@/components/LiveDate";
import PageContainer from "@/components/PageContainer";
import { Link } from "@/i18n/navigation";
import { getNotices } from "@/lib/content/site";
import { formatISODate } from "@/utils/date";

export async function generateMetadata({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const { notices } = await getMessages();

  return {
    title: notices.meta.title,
    description: notices.meta.description,
  };
}

export default async function NoticesPage({
  params,
}: {
  params: { locale: string };
}) {
  setRequestLocale(params.locale);
  const { notices } = await getMessages();
  const locale = await getLocale();
  const noticesData = await getNotices(locale);

  return (
    <PageContainer>
      <header className="bg-gray-50">
        <div className="container mx-auto max-w-7xl px-4 py-16 md:px-8 xl:px-20">
          <div className="text-center">
            <h1 className="break-keep text-4xl font-bold text-gray-900">
              {notices.title}
            </h1>
            <p className="mt-4 break-keep text-lg text-gray-800">
              {notices.subtitle}
            </p>
          </div>
        </div>
      </header>

      <section className="container mx-auto max-w-7xl px-4 py-16 md:px-8 xl:px-20">
        <div className="overflow-x-auto">
          <table className="min-w-full border-t border-gray-200">
            <thead>
              <tr className="bg-gray-50 text-left text-sm font-semibold text-gray-600">
                <th scope="col" className="min-w-16 p-4">
                  {notices.table.number}
                </th>
                <th scope="col" className="flex-1 p-4">
                  {notices.table.title}
                </th>
                <th scope="col" className="min-w-24 p-4 text-right">
                  {notices.table.date}
                </th>
              </tr>
            </thead>
            <tbody>
              {noticesData?.length === 0 ? (
                <tr>
                  <td colSpan={3} className="py-8 text-center">
                    <div className="text-gray-600">{notices.noNotices}</div>
                  </td>
                </tr>
              ) : (
                noticesData?.map((notice, index) => {
                  return (
                    <tr key={notice.id} className="border-b hover:bg-gray-100">
                      <td className="relative min-w-16 p-4 text-sm tabular-nums text-gray-500">
                        <span className="relative">
                          {noticesData.length - index}
                          <NewNoticeDot date={notice.date} />
                        </span>
                      </td>
                      <td className="flex-1 p-4">
                        <Link
                          href={`/notices/${notice.id}`}
                          className="relative block flex items-center truncate font-medium text-gray-800"
                        >
                          {notice.type === "Announcement" ? (
                            <span className="mr-2 inline-block shrink-0 text-gray-600">
                              <MegaphoneIcon size={16} />
                            </span>
                          ) : notice.type === "Registration" ? (
                            <span className="mr-2 inline-block shrink-0 text-gray-600">
                              <TicketIcon size={16} />
                            </span>
                          ) : notice.type === "Rules" ? (
                            <span className="mr-2 inline-block shrink-0 text-gray-600">
                              <FileIcon size={16} />
                            </span>
                          ) : null}
                          {notice.title}
                        </Link>
                      </td>
                      <td className="min-w-24 p-4 text-right text-sm tabular-nums tracking-tight">
                        {formatISODate(notice.date)}
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </div>
      </section>
    </PageContainer>
  );
}
