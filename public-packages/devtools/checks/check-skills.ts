import { Command, CommanderError } from "commander";

import { baseOption, changedPaths } from "../pr/affected.ts";
import { repoRoot } from "../shared/repository.ts";
import { runScript } from "../shared/run.ts";
import { changedOwners } from "../skills/changes.ts";
import { fixSkills } from "../skills/fix.ts";
import { finding, printReport, report } from "../skills/report.ts";
import { validateSkills } from "../skills/validate.ts";

type SkillOptions = {
  affected?: boolean;
  audit?: boolean;
  base?: string;
  dryRun?: boolean;
  fix?: boolean;
  json?: boolean;
  root?: string;
  strict?: boolean;
};

function options(args: string[]) {
  const values = new Command("check-skills")
    .description("Check skill metadata, resources and local links")
    .option("--root <path>", "Repository root", (path, previous?: string) => {
      if (!path.trim() || previous !== undefined)
        throw new Error("Provide a single nonempty --root path.");
      return path;
    })
    .addOption(baseOption())
    .option("--affected", "Run check:skills only if a change can affect a skill")
    .option("--audit", "Include advisory checks and token counts")
    .option("--strict", "Fail on warnings")
    .option("--json", "Write a machine-readable report")
    .option("--fix", "Format skill frontmatter")
    .option("--dry-run", "Preview changes with --fix")
    .configureOutput({ writeErr: () => {} })
    .exitOverride()
    .parse(args, { from: "user" })
    .opts<SkillOptions>();
  if (
    (values.dryRun && !values.fix) ||
    (values.fix && (values.json || values.strict || values.audit))
  ) {
    throw new Error(
      "Use --dry-run only with --fix. Keep reports, audits and strict checks read-only.",
    );
  }
  if (values.affected && Object.keys(values).some((key) => key !== "affected" && key !== "base")) {
    throw new Error("Use --affected alone or with --base.");
  }
  return values;
}

function checkAffected(base?: string) {
  const paths = changedPaths(base);
  if (paths && changedOwners(repoRoot, paths)?.size === 0) {
    console.info("No skill changes");
    return 0;
  }
  return runScript("check:skills");
}

function formatSkills(result: ReturnType<typeof validateSkills>, dryRun: boolean) {
  const fix = fixSkills(result, dryRun);
  for (const file of fix.paths)
    console.log(`${dryRun ? "Would format" : "Formatted"} ${file} (YAML frontmatter)`);
  return fix.result;
}

function reportFailure(args: string[], error: unknown) {
  if (error instanceof CommanderError && error.exitCode === 0) return 0;
  if (!args.includes("--json")) {
    console.error(error instanceof Error ? error.message : String(error));
    return 1;
  }
  printReport(
    report({
      entries: 0,
      files: [],
      findings: [
        finding(
          ".",
          "input",
          "Unable to read project or arguments.",
          "Check --root, options, repo-cli.json and file permissions.",
        ),
      ],
    }),
    true,
  );
  return 1;
}

export async function runSkills(args = process.argv.slice(2)) {
  try {
    const values = options(args);
    if (values.affected) return checkAffected(values.base);
    let result = validateSkills(values.root ?? process.cwd());
    if (values.fix) result = formatSkills(result, Boolean(values.dryRun));
    const audit = values.audit
      ? (await import("../skills/audit.ts")).auditSkills(result)
      : undefined;
    const output = report(result, audit);
    if (!values.dryRun || output.totals.errors) printReport(output, values.json);
    return output.totals.errors || (values.strict && output.totals.warnings) ? 1 : 0;
  } catch (error) {
    return reportFailure(args, error);
  }
}
if (import.meta.main) process.exitCode = await runSkills();
