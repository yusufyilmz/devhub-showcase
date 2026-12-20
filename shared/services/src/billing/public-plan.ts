import { z } from "zod";

export const publicPlanSchema = z.object({
  amount: z.number().int().min(0),
  available: z.literal(true),
  currency: z.string().length(3),
  interval: z.literal("month"),
  mode: z.literal("test"),
});

export type PublicPlan = z.infer<typeof publicPlanSchema>;

const stripeHosts = new Set(["checkout.stripe.com", "billing.stripe.com"]);

export function billingDestination(url: string) {
  const target = new URL(url);
  if (
    target.protocol !== "https:" ||
    target.username ||
    target.password ||
    target.port ||
    !stripeHosts.has(target.hostname)
  )
    throw new Error("Invalid billing destination.");
  return target.href;
}
