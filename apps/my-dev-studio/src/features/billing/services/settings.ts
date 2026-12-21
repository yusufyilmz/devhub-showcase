import { z } from "zod";

import type { BillingServiceSettings } from "@mydevstudio/services/billing/server";
import type { GatewaySettings, StripeBillingSettings } from "@mydevstudio/services/billing/stripe";

import { env } from "@/env";

import { createStripeStore } from "./stripe-store";

const limit = z.coerce.number().int().min(1).max(100000);

export function stripeLimits() {
  return {
    chat: limit.parse(env.STRIPE_PRO_CHAT_LIMIT),
    editor: limit.parse(env.STRIPE_PRO_EDITOR_LIMIT),
  };
}

export function billingServiceSettings(): BillingServiceSettings {
  return { serviceRoleKey: env.SUPABASE_SERVICE_ROLE_KEY, url: env.NEXT_PUBLIC_SUPABASE_URL };
}

export function stripeSettings(): StripeBillingSettings {
  return {
    billingPath: "/studio/billing",
    customerKeyPrefix: "mydevstudio-customer",
    key: env.STRIPE_SECRET_KEY,
    origin: env.NEXT_PUBLIC_SITE_URL,
    price: env.STRIPE_PRO_PRICE_ID,
    webhook: env.STRIPE_WEBHOOK_SECRET,
  };
}

export function gatewaySettings(): GatewaySettings {
  return {
    ...stripeSettings(),
    createStore: () => createStripeStore(billingServiceSettings(), stripeLimits()),
  };
}
