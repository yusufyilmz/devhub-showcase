import { checkout } from "@mydevstudio/services/billing/stripe";

import { billingPost } from "@/features/billing/services/get-billing";
import { gatewaySettings } from "@/features/billing/services/settings";

export function POST(request: Request) {
  return billingPost(request, (account) => checkout(account, gatewaySettings()));
}
