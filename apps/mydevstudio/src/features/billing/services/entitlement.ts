import { z } from "zod";

import { planAccess } from "@mydevstudio/services/billing";

export const featureSchema = z.enum(["portfolio_chat", "studio_assistant"]);
export type PremiumFeature = z.infer<typeof featureSchema>;
export const entitlementSchema = z.object({
  account_id: z.uuid(),
  chat_limit: z.number().int().min(0).max(100000),
  editor_limit: z.number().int().min(0).max(100000),
  period_end: z.iso.datetime({ offset: true }),
  period_start: z.iso.datetime({ offset: true }),
  plan: z.enum(["free", "pro"]),
  status: z.enum(["inactive", "active", "trialing", "past_due", "canceled"]),
});
export type Entitlement = z.infer<typeof entitlementSchema>;

export function entitlementSummary(record: Entitlement | null, now = Date.now()) {
  const access = planAccess(
    record?.plan === "pro"
      ? {
          end: record.period_end,
          start: record.period_start,
          status: record.status,
        }
      : null,
    now,
  );
  const active = access === "active";
  return {
    access,
    limits: {
      portfolio_chat: active && record ? record.chat_limit : 0,
      studio_assistant: active && record ? record.editor_limit : 0,
    },
    periodEnd: record?.period_end ?? null,
    periodStart: record?.period_start ?? null,
    plan: active ? ("pro" as const) : ("free" as const),
  };
}
