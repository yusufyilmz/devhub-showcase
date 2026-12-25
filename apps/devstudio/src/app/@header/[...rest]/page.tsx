import { SiteHeader } from "@/components/site-header";
import { getPageChrome } from "@/features/site/utils/page-chrome";

// The catch-all matches every other URL, so client navigation never keeps a stale header.
export default async function HeaderSlot({
  params,
  searchParams,
}: {
  params: Promise<{ rest: string[] }>;
  searchParams: Promise<{ chat?: string }>;
}) {
  const { rest } = await params;
  return <SiteHeader chrome={getPageChrome(rest, await searchParams)} />;
}
