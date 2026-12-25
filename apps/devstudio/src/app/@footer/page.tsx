import { SiteFooter } from "@/components/site-footer";
import { getPageChrome } from "@/features/site/utils/page-chrome";

export default async function HomeFooterSlot({
  searchParams,
}: {
  searchParams: Promise<{ chat?: string }>;
}) {
  return <SiteFooter chrome={getPageChrome([], await searchParams)} />;
}
