import { useEffect, useState } from "react";

import { z } from "zod";

import { urls } from "@internal/config/urls";
import { publicPlanSchema } from "@mystudio/services/billing";
import { PlanPrice } from "@mystudio/ui/billing";

import { type BillingRequest, defaultBillingRequest } from "../../types/billing/types";

const studioPlan = publicPlanSchema.extend({
  chatLimit: z.number().int().positive(),
  editorLimit: z.number().int().positive(),
});

export function StudioPlanDetails({
  request = defaultBillingRequest,
}: {
  request?: BillingRequest;
}) {
  const [plan, setPlan] = useState<z.infer<typeof studioPlan> | null>(null);
  const [failed, setFailed] = useState(false);
  useEffect(() => {
    const controller = new AbortController();
    request(urls.billing.pricing(), { signal: controller.signal })
      .then(async (response) => {
        if (!response.ok) throw new Error("Unavailable");
        const value = studioPlan.parse(await response.json());
        if (!controller.signal.aborted) setPlan(value);
      })
      .catch(() => {
        if (!controller.signal.aborted) setFailed(true);
      });
    return () => controller.abort();
  }, [request]);
  if (failed)
    return (
      <p>Pro sandbox pricing is temporarily unavailable. Your free portfolio remains available.</p>
    );
  if (!plan) return <p role="status">Loading Pro test price…</p>;
  const digits = ["isk", "ugx"].includes(plan.currency.toLowerCase())
    ? 2
    : (new Intl.NumberFormat("en", { currency: plan.currency, style: "currency" }).resolvedOptions()
        .maximumFractionDigits ?? 2);
  const price = new Intl.NumberFormat("en", { currency: plan.currency, style: "currency" }).format(
    plan.amount / 10 ** digits,
  );

  return (
    <PlanPrice
      description={`${plan.chatLimit} visitor chat attempts and ${plan.editorLimit} private assistant attempts per billing period.`}
      interval=" / month · test price"
      price={price}
    />
  );
}
