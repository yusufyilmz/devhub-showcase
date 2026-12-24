import { generatePageForgeRecipe } from "../../studio/pageforge-recipe";
import { estimateCostMicros, type ModelPrice } from "../cost";
import type { DesignModel } from "../design-model";
import type { ComparisonBrief } from "./briefs";

export type ComparisonCandidate = {
  label: string;
  model: DesignModel;
  price?: ModelPrice;
  // True for a dry run, where usage is estimated rather than reported by a provider.
  estimated?: boolean;
};

// Records hold metrics only. They never contain the brief, the prompt or the draft text.
export type ComparisonRecord = {
  briefId: string;
  language: ComparisonBrief["language"];
  candidate: string;
  provider: DesignModel["provider"];
  model: string;
  status: "ok" | "failed";
  error?: string;
  opensInEditor: boolean;
  pages: number;
  sections: number;
  referencesUsed: number;
  removedFacts: number;
  missingFacts: number;
  inputTokens: number;
  outputTokens: number;
  usageSource: "reported" | "estimated";
  costMicros: number | null;
  durationMs: number;
  // Filled in by a reviewer after opening the draft in the editor.
  qualityNotes: string;
};

export async function runDesignComparison({
  briefs,
  candidates,
  now = () => performance.now(),
}: {
  briefs: readonly ComparisonBrief[];
  candidates: readonly ComparisonCandidate[];
  now?: () => number;
}): Promise<ComparisonRecord[]> {
  const records: ComparisonRecord[] = [];
  for (const candidate of candidates) {
    for (const brief of briefs) {
      const started = now();
      const base = {
        briefId: brief.id,
        candidate: candidate.label,
        language: brief.language,
        model: candidate.model.model,
        provider: candidate.model.provider,
        qualityNotes: "",
        usageSource: candidate.estimated ? ("estimated" as const) : ("reported" as const),
      };
      try {
        const proposal = await generatePageForgeRecipe({
          brief: brief.text,
          model: candidate.model,
        });
        records.push({
          ...base,
          costMicros: estimateCostMicros(candidate.price, proposal.usage),
          durationMs: Math.round(now() - started),
          inputTokens: proposal.usage.inputTokens,
          missingFacts: proposal.missingFacts.length,
          opensInEditor: true,
          outputTokens: proposal.usage.outputTokens,
          pages: proposal.draft.pages.length,
          referencesUsed: proposal.references.length,
          removedFacts: proposal.removedFacts,
          sections: proposal.draft.pages.reduce((count, page) => count + page.sections.length, 0),
          status: "ok",
        });
      } catch (error) {
        records.push({
          ...base,
          costMicros: null,
          durationMs: Math.round(now() - started),
          error: error instanceof Error ? error.message : "Unknown error",
          inputTokens: 0,
          missingFacts: 0,
          opensInEditor: false,
          outputTokens: 0,
          pages: 0,
          referencesUsed: 0,
          removedFacts: 0,
          sections: 0,
          status: "failed",
        });
      }
    }
  }
  return records;
}

export function summarizeComparison(records: readonly ComparisonRecord[]) {
  const groups = new Map<string, ComparisonRecord[]>();
  for (const record of records) {
    groups.set(record.candidate, [...(groups.get(record.candidate) ?? []), record]);
  }
  return [...groups].map(([candidate, rows]) => {
    const priced = rows.filter((row) => row.costMicros !== null);
    return {
      averageMs: Math.round(rows.reduce((sum, row) => sum + row.durationMs, 0) / rows.length),
      candidate,
      costMicros: priced.length
        ? priced.reduce((sum, row) => sum + (row.costMicros ?? 0), 0)
        : null,
      failed: rows.filter((row) => row.status === "failed").length,
      opened: rows.filter((row) => row.opensInEditor).length,
      removedFacts: rows.reduce((sum, row) => sum + row.removedFacts, 0),
      runs: rows.length,
    };
  });
}
