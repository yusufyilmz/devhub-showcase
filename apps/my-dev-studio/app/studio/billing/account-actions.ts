"use server";

import { assignBillingProfile, readBillingSummary } from "@/services/billing/billing-account";

/** Binding for the billing provider: the owner's plan, usage and assignment. */
export async function readBillingSummaryAction() {
  return readBillingSummary();
}

/** Binding for the billing provider: assigns Pro to one of the owner's profiles. */
export async function assignBillingProfileAction(input: {
  profileId: string | null;
  chatEnabled: boolean;
}) {
  return assignBillingProfile(input);
}
