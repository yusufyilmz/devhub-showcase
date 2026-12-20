import { checkout } from "@mydevstudio/services/billing/stripe";

import { billingPost } from "@/features/billing/get-billing";
import { gatewaySettings } from "@/features/billing/settings";

export function POST(request: Request) {
  return billingPost(request, (account) => checkout(account, gatewaySettings()));
}
