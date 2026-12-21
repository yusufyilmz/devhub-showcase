import { allowBillingSession } from "@internal/lib/services/rate-limits";
import { logger } from "@internal/utils/logger";
import { createClient as createServerClient } from "@mydevstudio/services/auth/server";
import { billingPost as billingPostCore } from "@mydevstudio/services/billing/handler";

import { env } from "../../../env";
import { clientAddress } from "../../../lib/client-address";
import { billingMessages } from "../constants/messages";

const nextWarning = { BILLING_RATE_LIMIT: 0, STRIPE_RATE_LIMIT: 0 };

function warnLimit(errorCode: keyof typeof nextWarning) {
  const now = Date.now();
  if (nextWarning[errorCode] > now) return;
  nextWarning[errorCode] = now + 60_000;
  logger.warn(
    { errorCode, event: "billing.session.throttled", outcome: "rejected" },
    "Billing session rate limit reached",
  );
}

export function billingPost(request: Request, action: (account: string) => Promise<string>) {
  return billingPostCore(
    request,
    async (account) => {
      try {
        return await action(account);
      } catch (error) {
        if (error && typeof error === "object" && "statusCode" in error && error.statusCode === 429)
          warnLimit("STRIPE_RATE_LIMIT");
        throw error;
      }
    },
    () => createServerClient(env),
    async (account) => {
      const allowed = await allowBillingSession(clientAddress(request.headers), account);
      if (!allowed) warnLimit("BILLING_RATE_LIMIT");
      return allowed;
    },
    billingMessages,
  );
}
