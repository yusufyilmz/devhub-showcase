import { z } from "zod";

import { readPublicProfileByUsername } from "@internal/lib/services/published-profile";
import { allowPortfolioChat } from "@internal/lib/services/rate-limits";
import { buildPublicPortfolioKnowledge, usernameSchema } from "@internal/types";

export const portfolioChatInput = z.object({
  category: z.string().max(50).optional(),
  content: z.string().trim().min(1).max(2000),
  type: z.enum(["cv", "referral"]),
});
export function createMainPortfolioChat({
  configured,
  visitorAddress,
}: {
  configured: () => boolean;
  visitorAddress: () => Promise<string>;
}) {
  const session = z.uuid();
  /** Resolve data on the server for every request, including after unpublishing. */
  async function requireMainPortfolioChat(username: string, sessionId: string) {
    const validUsername = usernameSchema.parse(username);
    session.parse(sessionId);
    const snapshot = await readPublicProfileByUsername(validUsername);
    // The paid multiuser launch belongs to the later entitlement/widget steps.
    if (snapshot?.id !== "main") throw new Error("Portfolio chat is not available.");
    const knowledge = buildPublicPortfolioKnowledge(snapshot);
    if (!knowledge) throw new Error("Portfolio chat is not available.");
    if (!configured()) throw new Error("Portfolio chat is not configured.");
    if (!(await allowPortfolioChat(snapshot.id, await visitorAddress())))
      throw new Error("Portfolio chat limit reached. Please try later.");
    return { knowledge, snapshot };
  }

  /** Recheck permission after a non-streaming answer without reserving another attempt. */
  async function assertCurrentPublication(
    username: string,
    id: string | undefined,
    revision: number,
  ) {
    const latest = await readPublicProfileByUsername(username);
    if (!latest?.isPublic || latest.id !== id || latest.revision !== revision)
      throw new Error("The published portfolio changed. Reload before asking again.");
  }

  return { assertCurrentPublication, requireMainPortfolioChat };
}
