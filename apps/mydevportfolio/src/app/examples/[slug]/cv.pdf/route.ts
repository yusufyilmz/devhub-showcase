import { cvResponse } from "../../../../features/cv/get-response";
import { getExample } from "../../../../features/home/examples";

export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const example = getExample((await params).slug);
  if (!example) return new Response(null, { status: 404 });
  const response = await cvResponse({
    id: "example",
    profile: { ...example.profile, title: `Fictional example · ${example.profile.title}` },
    revision: 1,
    updatedAt: "2026-01-01T00:00:00.000Z",
  });
  response.headers.set("X-Robots-Tag", "noindex, nofollow");
  return response;
}
