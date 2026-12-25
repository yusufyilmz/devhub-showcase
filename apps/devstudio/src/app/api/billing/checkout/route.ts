import { checkout } from "@mystudio/services/billing/stripe";

import { billingPost } from "@/lib/billing/get-billing";
import { gatewaySettings } from "@/lib/billing/settings";

export function POST(request: Request) {
  return billingPost(request, (account) => checkout(account, gatewaySettings()));
}
