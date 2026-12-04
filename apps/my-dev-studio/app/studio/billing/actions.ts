"use server";

import { readProfileStatus } from "@/services/profile/profile-save";

export async function readBillingProfileAction() {
  return readProfileStatus();
}
