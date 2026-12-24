// Run from the repository root:
//   pnpm exec tsx packages/assistant/src/generation/comparison/cli.ts [--models=...] [--briefs=N] [--out=file]
// A dry run is the default. Add --live to make real, billed model calls.
import { writeFile } from "node:fs/promises";

import { env } from "@internal/config/env";

import { comparisonBriefs } from "./briefs";
import { buildCandidates, parseComparisonArgs } from "./candidates";
import { runDesignComparison, summarizeComparison } from "./run";

// Prints only summaries. Briefs, prompts and keys are never written here.
function print(line: string) {
  process.stdout.write(`${line}\n`);
}

async function main() {
  const args = parseComparisonArgs(process.argv.slice(2));
  const candidates = buildCandidates(args.candidates, {
    anthropicApiKey: env.ANTHROPIC_API_KEY,
    live: args.live,
    openaiApiKey: env.OPENAI_API_KEY,
    openaiModel: env.OPENAI_EDITOR_MODEL,
  });
  print(
    args.live
      ? "LIVE run: real model calls are made and billed."
      : "Dry run: fake models only. No network calls and no cost.",
  );
  const records = await runDesignComparison({
    briefs: comparisonBriefs.slice(0, args.briefLimit),
    candidates,
  });
  for (const row of summarizeComparison(records)) {
    const cost =
      row.costMicros === null ? "not priced" : `$${(row.costMicros / 1_000_000).toFixed(4)}`;
    print(
      `${row.candidate}: runs ${row.runs}, opened ${row.opened}, failed ${row.failed}, removed facts ${row.removedFacts}, cost ${cost}, average ${row.averageMs} ms`,
    );
  }
  if (args.out) {
    await writeFile(
      args.out,
      JSON.stringify({ generatedAt: new Date().toISOString(), live: args.live, records }, null, 2),
    );
    print(`Wrote ${records.length} records. Add quality notes by hand before comparing.`);
  }
}

main().catch((error: unknown) => {
  process.stderr.write(`${error instanceof Error ? error.message : "Comparison failed."}\n`);
  process.exitCode = 1;
});
