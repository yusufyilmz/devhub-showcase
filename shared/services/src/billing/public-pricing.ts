import {
  createStripe,
  StripeBilling,
  type StripeBillingSettings,
  stripeConfiguration,
} from "./stripe-billing.ts";

export async function publicPricing(settings: StripeBillingSettings) {
  const config = stripeConfiguration(settings);
  return new StripeBilling(createStripe(config, 2500), config).publicPlan();
}
