import { createClient as createServerClient } from "@shared/auth/server";
import { billingPost as billingPostCore } from "@shared/billing/handler";

export function billingPost(request: Request, action: (account: string) => Promise<string>) {
  return billingPostCore(request, action, createServerClient);
}
