import { allowPricing } from "@internal/lib/services/rate-limits";
import { publicPricing } from "@mydevstudio/services/billing/stripe";

import { stripeLimits, stripeSettings } from "@/features/billing/services/settings";

import { clientAddress } from "../../../../lib/client-address";

// This host has one configured public plan. Share a refresh across concurrent cache misses.
let cached: { expires: number; plan: ReturnType<typeof publicPricing> } | undefined;
function currentPlan() {
  if (cached && cached.expires > Date.now()) return cached.plan;
  const plan = publicPricing(stripeSettings());
  cached = { expires: Date.now() + 300_000, plan };
  plan.catch(() => {
    if (cached?.plan === plan) cached = undefined;
  });
  return plan;
}

export async function GET(request: Request) {
  try {
    if (!(await allowPricing(clientAddress(request.headers))))
      return Response.json(
        { available: false, mode: "test" },
        { headers: { "Cache-Control": "no-store" }, status: 429 },
      );
    const { chat, editor } = stripeLimits();
    return Response.json(
      { ...(await currentPlan()), chatLimit: chat, editorLimit: editor },
      {
        headers: { "Cache-Control": "public, max-age=60, s-maxage=300" },
      },
    );
  } catch {
    return Response.json(
      { available: false, mode: "test" },
      { headers: { "Cache-Control": "no-store" }, status: 503 },
    );
  }
}
