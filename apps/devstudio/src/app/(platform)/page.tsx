import { renderHome } from "@/features/platform/home/home-route";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ chat?: string }>;
} = {}) {
  return renderHome("en", (await searchParams)?.chat === "preview");
}
