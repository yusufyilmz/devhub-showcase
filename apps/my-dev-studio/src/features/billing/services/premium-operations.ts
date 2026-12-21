import { type PremiumOperation, runPremiumOperation } from "@mydevstudio/services/billing";
import {
  type BillingServiceSettings,
  billingServiceClient,
} from "@mydevstudio/services/billing/server";

import {
  entitlementSchema,
  entitlementSummary,
  featureSchema,
  type PremiumFeature,
} from "./entitlement";
import { type BillingClient, PremiumUsageRepository } from "./repository";

export function createPremiumUsage(settings: BillingServiceSettings) {
  return new PremiumUsageRepository(billingServiceClient(settings) as unknown as BillingClient);
}

export function runBilledOperation<T>(
  settings: BillingServiceSettings,
  input: PremiumOperation<PremiumFeature>,
  operation: () => Promise<T>,
) {
  featureSchema.parse(input.feature);
  return runPremiumOperation(createPremiumUsage(settings), input, operation);
}

export async function premiumChatAccount(
  profileId: string,
  settings: BillingServiceSettings,
): Promise<string | null> {
  const db = billingServiceClient(settings);
  const row = await db
    .from("portfolio_profiles")
    .select("owner_id,is_public")
    .eq("id", profileId)
    .maybeSingle();
  if (row.error) throw new Error("Unavailable");
  if (!row.data?.is_public || !row.data.owner_id) return null;
  const account = row.data.owner_id;
  const assignment = await db
    .from("billing_assignments")
    .select("profile_id,chat_enabled")
    .eq("account_id", account)
    .maybeSingle();
  const entitlement = await db
    .from("billing_entitlements")
    .select("*")
    .eq("account_id", account)
    .maybeSingle();
  if (assignment.error || entitlement.error) throw new Error("Unavailable");
  if (!assignment.data?.chat_enabled || assignment.data.profile_id !== profileId) return null;
  const summary = entitlementSummary(entitlementSchema.parse(entitlement.data));
  return summary.plan === "pro" && summary.limits.portfolio_chat > 0 ? account : null;
}
