import { SiteFooter } from "@/components/site-footer";
import { getPageChrome } from "@/lib/site/page-chrome";

// The catch-all matches every other URL, so client navigation never keeps a stale footer.
export default async function FooterSlot({
  params,
  searchParams,
}: {
  params: Promise<{ rest: string[] }>;
  searchParams: Promise<{ chat?: string }>;
}) {
  const { rest } = await params;
  return <SiteFooter chrome={getPageChrome(rest, await searchParams)} />;
}
