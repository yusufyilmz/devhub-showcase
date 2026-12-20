import { z } from "zod";

export type PlanAccess =
  | "free"
  | "active"
  | "expired"
  | "scheduled"
  | "past_due"
  | "canceled"
  | "inactive";

export interface SubscriptionPeriod {
  end: string;
  start: string;
  status: "active" | "trialing" | "inactive" | "past_due" | "canceled";
}

export function planAccess(record: SubscriptionPeriod | null, now = Date.now()): PlanAccess {
  if (!record) return "free";
  if (record.status !== "active" && record.status !== "trialing") return record.status;
  const start = Date.parse(record.start);
  const end = Date.parse(record.end);
  if (!(start < end)) return "inactive";
  if (now < start) return "scheduled";
  return now < end ? "active" : "expired";
}

export interface PremiumOperation<Feature extends string = string> {
  accountId: string;
  feature: Feature;
  requestId: string;
  resourceId: string;
  signal?: AbortSignal;
}

export interface PremiumUsage<Feature extends string = string> {
  finish(requestId: string, outcome: "succeeded" | "failed"): Promise<void>;
  reserve(
    accountId: string,
    resourceId: string,
    feature: Feature,
    requestId: string,
  ): Promise<boolean>;
}

/** Invoke only with server-resolved identities and a trusted reservation adapter. */
export async function runPremiumOperation<T, Feature extends string = string>(
  usage: PremiumUsage<Feature>,
  input: PremiumOperation<Feature>,
  operation: () => Promise<T>,
): Promise<T> {
  z.uuid().parse(input.accountId);
  z.uuid().parse(input.requestId);
  z.string().min(1).parse(input.feature);
  z.string().min(1).parse(input.resourceId);
  input.signal?.throwIfAborted();
  if (!(await usage.reserve(input.accountId, input.resourceId, input.feature, input.requestId)))
    throw new Error("Premium access unavailable or allowance exhausted.");
  let value: T;
  try {
    input.signal?.throwIfAborted();
    value = await operation();
    input.signal?.throwIfAborted();
  } catch (error) {
    await usage.finish(input.requestId, "failed").catch(() => undefined);
    throw error;
  }
  await usage.finish(input.requestId, "succeeded").catch(() => undefined);
  return value;
}
