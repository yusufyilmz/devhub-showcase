import { createAnthropicDesignModel } from "../anthropic-design-model";
import { priceFor } from "../cost";
import { defaultOpenAIDesignModel } from "../design-model";
import { createOpenAIDesignModel } from "../openai-design-model";
import { createFakeDesignModel } from "./fake-design-model";
import type { ComparisonCandidate } from "./run";

export const candidateNames = [
  "openai-current",
  "openai-reasoning",
  "claude-haiku-5-5",
  "claude-sonnet-5-6",
  "claude-opus-5-6",
] as const;
export type CandidateName = (typeof candidateNames)[number];
export const defaultCandidateNames: CandidateName[] = [
  "openai-current",
  "claude-sonnet-5-6",
  "claude-opus-5-6",
];

function isCandidate(name: string): name is CandidateName {
  return (candidateNames as readonly string[]).includes(name);
}

// Only the flags below are accepted. Nothing reaches a provider unless --live is given.
function modelList(value: string): CandidateName[] {
  const names = value
    .split(",")
    .map((name) => name.trim())
    .filter(Boolean);
  for (const name of names) {
    if (!isCandidate(name)) throw new Error(`Unknown model: ${name}`);
  }
  return names as CandidateName[];
}

function briefCount(value: string) {
  const count = Number(value);
  if (!Number.isInteger(count) || count < 1 || count > 20) {
    throw new Error("--briefs must be a whole number from 1 to 20.");
  }
  return count;
}

export function parseComparisonArgs(argv: readonly string[]) {
  const options = { briefLimit: 20, candidates: [...defaultCandidateNames], live: false } as {
    briefLimit: number;
    candidates: CandidateName[];
    live: boolean;
    out?: string;
  };
  for (const arg of argv) {
    if (arg === "--live") options.live = true;
    else if (arg.startsWith("--models=")) options.candidates = modelList(arg.slice(9));
    else if (arg.startsWith("--briefs=")) options.briefLimit = briefCount(arg.slice(9));
    else if (arg.startsWith("--out=")) options.out = arg.slice(6);
    else throw new Error(`Unknown option: ${arg}`);
  }
  return options;
}

export function buildCandidates(
  names: readonly CandidateName[],
  options: {
    live: boolean;
    anthropicApiKey?: string;
    openaiApiKey?: string;
    openaiModel?: string;
  },
): ComparisonCandidate[] {
  const openaiModel = options.openaiModel || defaultOpenAIDesignModel;
  return names.map((name): ComparisonCandidate => {
    if (name.startsWith("openai")) {
      if (options.live && !options.openaiApiKey) {
        throw new Error("OPENAI_API_KEY is required for live OpenAI runs.");
      }
      const reasoningEffort = name === "openai-reasoning" ? "medium" : "none";
      return {
        estimated: !options.live,
        label: name,
        model: options.live
          ? createOpenAIDesignModel({ model: openaiModel, reasoningEffort })
          : createFakeDesignModel(openaiModel, "openai"),
      };
    }
    if (options.live && !options.anthropicApiKey) {
      throw new Error("ANTHROPIC_API_KEY is required for live Anthropic runs.");
    }
    return {
      estimated: !options.live,
      label: name,
      model: options.live
        ? createAnthropicDesignModel({ apiKey: options.anthropicApiKey ?? "", model: name })
        : createFakeDesignModel(name, "anthropic"),
      price: priceFor(name),
    };
  });
}
