import { renderHome } from "@/components/platform/home/home-route";
import { createHomeMetadata } from "@/lib/site/get-site";

export const metadata = createHomeMetadata("en");

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ chat?: string }>;
} = {}) {
  return renderHome("en", (await searchParams)?.chat === "preview");
}
