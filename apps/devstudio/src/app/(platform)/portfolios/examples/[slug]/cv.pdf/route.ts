import { cvResponse } from "@/features/cv/services/get-response";
import { getPortfolioExample } from "@/features/platform/examples/data";

export const runtime = "nodejs";

export async function GET(request: Request, context: { params: Promise<{ slug: string }> }) {
  const item = getPortfolioExample((await context.params).slug);
  if (!item) return new Response("Example not found.", { status: 404 });
  const profile = {
    ...item.profile,
    title: `Fictional example · ${item.profile.title}`,
  };
  const preview = new URL(request.url).searchParams.get("view") === "1";
  const response = await cvResponse(
    { id: "example", profile, revision: 1, updatedAt: "2026-01-01T00:00:00.000Z" },
    preview ? "inline" : "attachment",
  );
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
