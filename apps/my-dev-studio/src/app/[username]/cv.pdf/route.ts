import {
  readPortfolioAccessStatus,
  readPublicProfileByUsername,
  resolvePublishedUsername,
} from "@internal/lib/services/published-profile";

import { cvResponse } from "@/features/cv/services/get-response";
import { readProtectedProfile } from "@/features/pageforge/portfolios/public/get-access-session";

export const runtime = "nodejs";

export const dynamic = "force-dynamic";

export async function GET(request: Request, context: { params: Promise<{ username: string }> }) {
  const preview = new URL(request.url).searchParams.get("view") === "1";
  let snapshot = await readPublicProfileByUsername((await context.params).username, "cv");
  if (!snapshot) {
    const gate = await readPortfolioAccessStatus((await context.params).username);
    if (gate) snapshot = await readProtectedProfile(gate.id, "cv");
  }
  if (!snapshot) {
    const alias = await resolvePublishedUsername((await context.params).username);
    if (alias && alias.username !== (await context.params).username) {
      const url = new URL(`/${encodeURIComponent(alias.username)}/cv.pdf`, request.url);
      if (preview) url.searchParams.set("view", "1");
      return new Response(null, {
        headers: {
          "Cache-Control": "private, no-store",
          Location: url.toString(),
        },
        status: 308,
      });
    }
    return new Response("CV not found.", {
      headers: { "Cache-Control": "no-store" },
      status: 404,
    });
  }
  return cvResponse(snapshot, preview ? "inline" : "attachment");
}
