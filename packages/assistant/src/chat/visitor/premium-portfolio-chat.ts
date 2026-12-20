import { z } from "zod";

import { readPublicProfileByUsername } from "@internal/lib/services/published-profile";
import { allowPortfolioChat } from "@internal/lib/services/rate-limits";
import { buildPublicPortfolioKnowledge, usernameSchema } from "@internal/types";
import type { PremiumOperation } from "@mydevstudio/services/billing";

import { PortfolioChatModel } from "./portfolio-chat-model";

export const premiumChatInput = z
  .object({
    message: z.string().trim().min(1).max(2000),
    requestId: z.uuid(),
    sessionId: z.uuid(),
    username: usernameSchema,
  })
  .strict();

type PremiumChatAccess = {
  configured: () => boolean;
  visitorAddress: () => Promise<string>;
  premiumChatAccount: (profileId: string) => Promise<string | null>;
  runBilledOperation: <T>(
    input: PremiumOperation<"portfolio_chat">,
    operation: () => Promise<T>,
  ) => Promise<T>;
};

export function createPremiumPortfolioChat({
  configured,
  visitorAddress,
  premiumChatAccount,
  runBilledOperation,
}: PremiumChatAccess) {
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
    if (!(await allowPortfolioChat(snapshot.id, await visitorAddress())))
      throw new Error("Limit reached");
    const answer = await runBilledOperation(
      {
        accountId: account,
        feature: "portfolio_chat",
        requestId: input.requestId,
        resourceId: snapshot.id,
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
