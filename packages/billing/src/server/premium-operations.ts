import { requireConfirmedUser } from "@shared/auth";
import { createClient } from "@shared/auth/server";

import { billingServiceClient } from "../client";
import { entitlementSchema } from "../schemas/entitlement";
import { entitlementSummary, runPremiumOperation } from "../services";
import { type BillingClient, BillingRepository, PremiumUsageRepository } from "./repository";

export async function readAccountBillingSummary(accountId: string) {
  const client = await createClient();
  const user = await requireConfirmedUser(client);
  if (user.id !== accountId) throw new Error("Billing unavailable.");
  return new BillingRepository(client as unknown as BillingClient).summary(user.id);
}

export function runBilledOperation<T>(
  input: Parameters<typeof runPremiumOperation>[1],
  operation: () => Promise<T>,
) {
  const usage = new PremiumUsageRepository(billingServiceClient() as unknown as BillingClient);
  return runPremiumOperation(usage, input, operation);
}

export async function premiumChatAccount(profileId: string) {
  const db = billingServiceClient();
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
