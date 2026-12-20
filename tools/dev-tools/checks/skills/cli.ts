import { Command, CommanderError } from "commander";

import { fixSkills } from "./fix.ts";
import { finding, printReport, report } from "./report.ts";
import { validateSkills } from "./validate.ts";

type SkillOptions = {
  audit?: boolean;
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
  return values;
}

export async function runSkills(args = process.argv.slice(2)) {
  try {
    const values = options(args);
    let result = validateSkills(values.root ?? process.cwd());
    if (values.fix) {
      const fix = fixSkills(result, Boolean(values.dryRun));
      result = fix.result;
      for (const file of fix.paths)
        console.log(`${values.dryRun ? "Would format" : "Formatted"} ${file} (YAML frontmatter)`);
    }
    const audit = values.audit ? (await import("./audit.ts")).auditSkills(result) : undefined;
    const output = report(result, audit);
    if (!values.dryRun || output.totals.errors) printReport(output, values.json);
    return output.totals.errors || (values.strict && output.totals.warnings) ? 1 : 0;
  } catch (error) {
    if (error instanceof CommanderError && error.exitCode === 0) return 0;
    if (args.includes("--json"))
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
    else console.error(error instanceof Error ? error.message : String(error));
    return 1;
  }
}
if (import.meta.main) process.exitCode = await runSkills();
