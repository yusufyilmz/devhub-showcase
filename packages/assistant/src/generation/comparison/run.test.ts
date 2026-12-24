import { describe, expect, it, vi } from "vitest";

import { priceFor } from "../cost";
import type { DesignModel } from "../design-model";
import { comparisonBriefs } from "./briefs";
import { buildCandidates, parseComparisonArgs } from "./candidates";
import { createFakeDesignModel } from "./fake-design-model";
import { runDesignComparison, summarizeComparison } from "./run";

describe("comparisonBriefs", () => {
  it("holds 20 fixed briefs, ten in English and ten in Turkish", () => {
    expect(comparisonBriefs).toHaveLength(20);
    expect(comparisonBriefs.filter(({ language }) => language === "en")).toHaveLength(10);
    expect(comparisonBriefs.filter(({ language }) => language === "tr")).toHaveLength(10);
    expect(new Set(comparisonBriefs.map(({ id }) => id)).size).toBe(20);
  });
});

describe("runDesignComparison", () => {
  it("records one result per brief and candidate, opening in the editor", async () => {
    const candidates = [
      { label: "fake-a", model: createFakeDesignModel("fake-a") },
      { label: "fake-b", model: createFakeDesignModel("fake-b") },
    ];
    const records = await runDesignComparison({ briefs: comparisonBriefs, candidates });

    expect(records).toHaveLength(40);
    for (const record of records) {
      expect(record.status).toBe("ok");
      expect(record.opensInEditor).toBe(true);
      expect(record.pages).toBeGreaterThanOrEqual(1);
      expect(record.qualityNotes).toBe("");
      expect(record.durationMs).toBeGreaterThanOrEqual(0);
    }
  });

  it("never writes brief text into its records", async () => {
    const records = await runDesignComparison({
      briefs: comparisonBriefs.slice(0, 3),
      candidates: [{ label: "fake", model: createFakeDesignModel("fake") }],
    });
    const serialized = JSON.stringify(records);
    for (const brief of comparisonBriefs.slice(0, 3)) {
      expect(serialized).not.toContain(brief.text);
    }
  });

  it("records a failed call with its generic error and keeps going", async () => {
    const failing: DesignModel = {
      generate: vi.fn().mockRejectedValue(new Error("Anthropic request failed with status 500.")),
      model: "claude-sonnet-5-6",
      provider: "anthropic",
    };
    const records = await runDesignComparison({
      briefs: comparisonBriefs.slice(0, 2),
      candidates: [{ label: "broken", model: failing }],
    });

    expect(records).toHaveLength(2);
    expect(records[0]).toMatchObject({
      error: "Anthropic request failed with status 500.",
      status: "failed",
    });
  });

  it("prices a call only when the candidate has a known price", async () => {
    const records = await runDesignComparison({
      briefs: comparisonBriefs.slice(0, 1),
      candidates: [
        {
          label: "priced",
          model: createFakeDesignModel("claude-haiku-5-5", "anthropic"),
          price: priceFor("claude-haiku-5-5"),
        },
        { label: "unpriced", model: createFakeDesignModel("gpt-6-luna") },
      ],
    });
    const priced = records.find(({ candidate }) => candidate === "priced");
    const unpriced = records.find(({ candidate }) => candidate === "unpriced");
    expect(priced?.costMicros).toBeGreaterThan(0);
    expect(unpriced?.costMicros).toBeNull();
  });

  it("summarises runs, opened drafts, removed facts and cost per candidate", async () => {
    const records = await runDesignComparison({
      briefs: comparisonBriefs.slice(0, 4),
      candidates: [{ label: "fake", model: createFakeDesignModel("fake") }],
    });
    const [summary] = summarizeComparison(records);
    expect(summary).toMatchObject({ candidate: "fake", opened: 4, runs: 4 });
  });
});

describe("parseComparisonArgs", () => {
  it("defaults to a dry run over all twenty briefs", () => {
    expect(parseComparisonArgs([])).toEqual({
      briefLimit: 20,
      candidates: ["openai-current", "claude-sonnet-5-6", "claude-opus-5-6"],
      live: false,
    });
  });

  it("makes real calls only with the explicit live flag", () => {
    expect(parseComparisonArgs(["--live"]).live).toBe(true);
    expect(parseComparisonArgs(["--models=claude-haiku-5-5"]).live).toBe(false);
  });

  it("accepts a chosen model list and a brief limit", () => {
    expect(
      parseComparisonArgs(["--models=openai-reasoning,claude-haiku-5-5", "--briefs=3"]),
    ).toMatchObject({
      briefLimit: 3,
      candidates: ["openai-reasoning", "claude-haiku-5-5"],
    });
  });

  it("rejects an unknown flag or model before any call", () => {
    expect(() => parseComparisonArgs(["--yes"])).toThrow("Unknown option");
    expect(() => parseComparisonArgs(["--models=unknown-model"])).toThrow("Unknown model");
  });
});

describe("buildCandidates", () => {
  it("uses fake models in a dry run, even for Anthropic names", () => {
    const candidates = buildCandidates(["claude-sonnet-5-6"], { live: false });
    expect(candidates[0]?.estimated).toBe(true);
    expect(candidates[0]?.model.provider).toBe("anthropic");
  });

  it("refuses a live Anthropic run without a key, naming only the setting", () => {
    expect(() =>
      buildCandidates(["claude-sonnet-5-6"], { anthropicApiKey: undefined, live: true }),
    ).toThrow("ANTHROPIC_API_KEY is required");
  });
});
