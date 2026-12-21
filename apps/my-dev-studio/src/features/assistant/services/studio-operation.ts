import { allowStudioAssistant } from "@internal/lib/services/rate-limits";
import { type PremiumOperation, runPremiumOperation } from "@mydevstudio/services/billing";

import { createPremiumUsage } from "@/features/billing/services/server";

export class StudioAttemptLimit extends Error {}

/** Reserve the owner's allowance first. A denied attempt releases that reservation. */
export function runStudioOperation<T>(
  input: Omit<PremiumOperation, "feature">,
  operation: () => Promise<T>,
) {
  const usage = createPremiumUsage();
  const attempt = { ...input, feature: "studio_assistant" as const };
  return runPremiumOperation(
    {
      finish: (id, outcome) => usage.finish(id, outcome),
      async reserve() {
        const { accountId, resourceId, feature, requestId } = attempt;
        if (!(await usage.reserve(accountId, resourceId, feature, requestId))) return false;
        try {
          if (!(await allowStudioAssistant(accountId))) throw new StudioAttemptLimit();
        } catch (error) {
          // Failed provider attempts count. A throttle refusal never reached the provider.
          await usage.cancel(attempt);
          throw error;
        }
        return true;
      },
    },
    attempt,
    operation,
  );
}
