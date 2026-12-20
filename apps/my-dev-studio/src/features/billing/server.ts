import { createClient } from "@mydevstudio/services/auth/server";

import { env } from "@/env";

import {
  readAccountBillingSummary as accountSummary,
  assignBillingProfile as assignProfile,
  readBillingSummary as billingSummary,
} from "./account";
import {
  runBilledOperation as bill,
  premiumChatAccount as chatAccount,
  createPremiumUsage as createUsage,
} from "./premium-operations";
import type { BillingDatabase } from "./repository";
import { billingServiceSettings } from "./settings";

const createSession = () => createClient<BillingDatabase>(env);

/** Presence only: this does not probe providers or prove working credentials. */
export function premiumAiConfigured() {
  return Boolean(
    env.OPENAI_API_KEY && env.REDIS_URL && env.REDIS_TOKEN && env.SUPABASE_SERVICE_ROLE_KEY,
  );
}

export function readBillingSummary() {
  return billingSummary(createSession, premiumAiConfigured);
}

export function assignBillingProfile(input: unknown) {
  return assignProfile(input, createSession);
}

export function readAccountBillingSummary(accountId: string) {
  return accountSummary(accountId, createSession);
}

export function premiumChatAccount(profileId: string) {
  return chatAccount(profileId, billingServiceSettings());
}

export function createPremiumUsage() {
  return createUsage(billingServiceSettings());
}

export function runBilledOperation<T>(
  input: Parameters<typeof bill>[1],
  operation: () => Promise<T>,
) {
  return bill(billingServiceSettings(), input, operation);
}
