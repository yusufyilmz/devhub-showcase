import { renderHome } from "@/features/platform/home/home-route";
import { createHomeMetadata } from "@/features/site/services/get-site";

export const metadata = createHomeMetadata("tr");

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ chat?: string }>;
} = {}) {
  return renderHome("tr", (await searchParams)?.chat === "preview");
}
