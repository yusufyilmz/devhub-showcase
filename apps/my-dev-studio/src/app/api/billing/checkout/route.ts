import { checkout } from "@shared/billing/server";

import { billingPost } from "@/features/billing/get-billing";

export function POST(request: Request) {
  return billingPost(request, checkout);
}
