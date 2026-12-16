import { renderHome } from "@/features/platform/home/HomeRoute";

export default async function Page({
  searchParams,
}: {
  searchParams?: Promise<{ chat?: string }>;
} = {}) {
  return renderHome("tr", (await searchParams)?.chat === "preview");
}
