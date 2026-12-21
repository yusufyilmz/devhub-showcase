import { headers } from "next/headers";

import { createPremiumPortfolioChat } from "@internal/assistant/chat";

import { env } from "@/env";
import {
  premiumChatAccount as chatAccount,
  runBilledOperation,
} from "@/features/billing/services/server";
import { clientAddress } from "@/lib/client-address";

export const { premiumChatAccount, premiumChatAvailable, answerPremiumChat } =
  createPremiumPortfolioChat({
    configured: () => Boolean(env.OPENAI_API_KEY && env.REDIS_URL && env.REDIS_TOKEN),
    premiumChatAccount: chatAccount,
    runBilledOperation,
    visitorAddress: async () => clientAddress(await headers()),
  });
