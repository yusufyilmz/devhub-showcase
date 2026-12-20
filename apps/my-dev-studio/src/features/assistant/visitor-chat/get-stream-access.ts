import { headers } from "next/headers";

import { createMainPortfolioChat } from "@internal/assistant/chat";

import { env } from "@/env";
import { clientAddress } from "@/lib/client-address";

export const { requireMainPortfolioChat, assertCurrentPublication } = createMainPortfolioChat({
  configured: () => Boolean(env.OPENAI_API_KEY && env.REDIS_URL && env.REDIS_TOKEN),
  visitorAddress: async () => clientAddress(await headers()),
});
