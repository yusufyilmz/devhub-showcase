import { describe, expect, it } from "vitest";

import { estimateCostMicros, priceFor, withinCostBudget } from "./cost";

describe("estimateCostMicros", () => {
  it("matches the plan's cost examples in micro-dollars", () => {
    // Full page on Opus 5.6: 60k in and 30k out is $0.84.
    expect(
      estimateCostMicros(priceFor("claude-opus-5-6"), {
        inputTokens: 60_000,
        outputTokens: 30_000,
      }),
    ).toBe(840_000);
    // Section change on Sonnet 5.6: 12k in and 3k out is about $0.05.
    expect(
      estimateCostMicros(priceFor("claude-sonnet-5-6"), {
        inputTokens: 12_000,
        outputTokens: 3_000,
      }),
    ).toBe(54_000);
    // Text change on Haiku 5.5: 3k in and 500 out is under $0.01.
    expect(
      estimateCostMicros(priceFor("claude-haiku-5-5"), { inputTokens: 3_000, outputTokens: 500 }),
    ).toBe(550);
  });

  it("returns null when the model has no configured price", () => {
    expect(priceFor("gpt-6-luna")).toBeUndefined();
    expect(estimateCostMicros(undefined, { inputTokens: 1, outputTokens: 1 })).toBeNull();
  });

  it("rounds a partial micro-dollar up so a call is never under-counted", () => {
    expect(
      estimateCostMicros(priceFor("claude-haiku-5-5"), { inputTokens: 1, outputTokens: 0 }),
    ).toBe(1);
  });
});

describe("withinCostBudget", () => {
  it("allows a call that keeps spend at or under the limit", () => {
    expect(withinCostBudget({ addMicros: 100, limitMicros: 1000, spentMicros: 900 })).toBe(true);
    expect(withinCostBudget({ addMicros: 101, limitMicros: 1000, spentMicros: 900 })).toBe(false);
  });
});

describe("long Haiku prompts", () => {
  it("uses the higher Haiku rate above 100,000 input tokens", () => {
    // 150k in and nothing out: 150k x $0.50 per MTok is $0.075.
    expect(
      estimateCostMicros(priceFor("claude-haiku-5-5"), { inputTokens: 150_000, outputTokens: 0 }),
    ).toBe(75_000);
  });
});
