"use server";

import { cookies, headers } from "next/headers";

import {
  issuePortfolioGrant,
  portfolioGrantCookie,
} from "@internal/lib/services/portfolio-password";
import { unlockPortfolio } from "@internal/lib/services/portfolio-unlock";

import { portfolioAccessConfiguration } from "@/features/pageforge/portfolios/public/get-access-session";

import { appConfig } from "../../../config";
import { env } from "../../../env";
import { clientAddress } from "../../../lib/client-address";

const denied = { error: "Could not unlock this portfolio.", ok: false as const };

/**
 * Unlocks one protected portfolio for this visitor. A correct password sets a portfolio-bound,
 * HttpOnly grant cookie. Next.js checks a present Origin against this host before the action runs;
 * a request with no Origin is refused here.
 */
export async function unlockPortfolioAction(username: string, password: string) {
  const requestHeaders = await headers();
  if (!requestHeaders.get("origin")) return denied;
  const address = clientAddress(requestHeaders);
  const result = await unlockPortfolio({
    address,
    portfolioAccessConfiguration,
    raw: JSON.stringify({ password }),
    username,
  });
  if (!result.ok) return { error: result.error, ok: false as const };
  (await cookies()).set(
    portfolioGrantCookie(result.id),
    issuePortfolioGrant(result.id, result.version, result.secret),
    {
      httpOnly: true,
      maxAge: appConfig.cookies.portfolioGrantMaxAge,
      path: "/",
      sameSite: "lax",
      secure: env.NODE_ENV === "production",
    },
  );
  return { ok: true as const };
}
