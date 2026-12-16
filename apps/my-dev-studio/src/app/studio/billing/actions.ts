"use server";

import { readProfileStatus } from "@/features/pageforge/portfolios/profile-save";

export async function readBillingProfileAction() {
  return readProfileStatus();
}
