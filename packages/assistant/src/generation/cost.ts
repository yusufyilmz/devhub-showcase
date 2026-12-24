// Prices in micro-dollars per million tokens, so that all arithmetic stays in integers.
// Source: the Claude pricing page, checked on 2026-12-24. Update these when Anthropic changes them.
export type TokenRates = { inputPerMTok: number; outputPerMTok: number };
export type ModelPrice = TokenRates & {
  // Haiku 5.5 charges more for a prompt above the threshold, so the rate depends on the input.
  longPrompt?: TokenRates & { threshold: number };
};

export const designModelPrices: Record<string, ModelPrice> = {
  "claude-haiku-5-5": {
    inputPerMTok: 100_000,
    longPrompt: { inputPerMTok: 500_000, outputPerMTok: 2_500_000, threshold: 100_000 },
    outputPerMTok: 500_000,
  },
  "claude-opus-5-6": { inputPerMTok: 4_000_000, outputPerMTok: 20_000_000 },
  "claude-sonnet-5-6": { inputPerMTok: 2_000_000, outputPerMTok: 10_000_000 },
};

export function priceFor(model: string): ModelPrice | undefined {
  return designModelPrices[model];
}

// Rounds up, so a call is never counted below its real cost. Returns null without a price.
export function estimateCostMicros(
  price: ModelPrice | undefined,
  usage: { inputTokens: number; outputTokens: number },
): number | null {
  if (!price) return null;
  const rates =
    price.longPrompt && usage.inputTokens > price.longPrompt.threshold ? price.longPrompt : price;
  const micros = usage.inputTokens * rates.inputPerMTok + usage.outputTokens * rates.outputPerMTok;
  return Math.ceil(micros / 1_000_000);
}

// A shared budget is checked before a call and charged after it. Redis counters can store
// these integers with INCRBY, so no database migration is needed for cost-based limits.
export function withinCostBudget(input: {
  addMicros: number;
  limitMicros: number;
  spentMicros: number;
}) {
  return input.spentMicros + input.addMicros <= input.limitMicros;
}
