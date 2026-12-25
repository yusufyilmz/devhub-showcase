import { renderHome } from "@/components/platform/home/home-route";
import { createHomeMetadata } from "@/lib/site/get-site";

export const metadata = createHomeMetadata("tr");

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ chat?: string }>;
} = {}) {
  return renderHome("tr", (await searchParams)?.chat === "preview");
}
