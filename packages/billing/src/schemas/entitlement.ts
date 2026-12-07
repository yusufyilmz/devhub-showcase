import { z } from "zod";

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
export type PlanAccess =
  | "free"
  | "active"
  | "expired"
  | "scheduled"
  | "past_due"
  | "canceled"
  | "inactive";
