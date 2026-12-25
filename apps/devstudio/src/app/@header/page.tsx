import { SiteHeader } from "@/components/site-header";
import { getPageChrome } from "@/features/site/utils/page-chrome";

export default async function HomeHeaderSlot({
  searchParams,
}: {
  searchParams: Promise<{ chat?: string }>;
}) {
  return <SiteHeader chrome={getPageChrome([], await searchParams)} />;
}
