import { z } from "zod";

import { premiumChatAccount, runBilledOperation } from "@shared/billing/server";
import { readPublicProfileByUsername } from "@shared/lib/services/published-profile";
import { allowPortfolioChat } from "@shared/lib/services/rate-limits";
import { buildPublicPortfolioKnowledge, usernameSchema } from "@shared/types";

import { PortfolioChatModel } from "./portfolio-chat-model";

export const premiumChatInput = z
  .object({
    message: z.string().trim().min(1).max(2000),
    requestId: z.uuid(),
    sessionId: z.uuid(),
    username: usernameSchema,
  })
  .strict();
export function createPremiumPortfolioChat({ configured }: { configured: () => boolean }) {
  async function premiumChatAvailable(profileId: string) {
    if (profileId === "main" || !configured()) return false;
    try {
      return Boolean(await premiumChatAccount(profileId));
    } catch {
      return false;
    }
  }
  async function answerPremiumChat(raw: unknown, signal: AbortSignal) {
    signal.throwIfAborted();
    const input = premiumChatInput.parse(raw);
    const snapshot = await readPublicProfileByUsername(input.username);
    if (!snapshot?.id || snapshot.id === "main") throw new Error("Unavailable");
    const knowledge = buildPublicPortfolioKnowledge(snapshot);
    const account = await premiumChatAccount(snapshot.id);
    if (!knowledge || !account || !configured()) throw new Error("Unavailable");
    if (!(await allowPortfolioChat(snapshot.id, input.sessionId))) throw new Error("Limit reached");
    const answer = await runBilledOperation(
      {
        accountId: account,
        feature: "portfolio_chat",
        profileId: snapshot.id,
        requestId: input.requestId,
        signal,
      },
      () => new PortfolioChatModel().answer(knowledge, input.message, signal),
    );
    const latest = await readPublicProfileByUsername(input.username);
    if (
      !latest?.isPublic ||
      latest.id !== snapshot.id ||
      latest.revision !== snapshot.revision ||
      !(await premiumChatAccount(snapshot.id))
    )
      throw new Error("The published portfolio changed. Reload before asking again.");
    return { answer, revision: snapshot.revision };
  }

  return { answerPremiumChat, premiumChatAccount, premiumChatAvailable };
}
