import { Command, CommanderError } from "commander";

import { changedOwners } from "../agents/skills/changes.ts";
import { policy } from "../agents/skills/discover.ts";
import { selectDocs, validateDocs } from "../agents/skills/docs.ts";
import { fixSkills } from "../agents/skills/fix.ts";
import { checkMarkdown, fixMarkdown } from "../agents/skills/markdown-tools.ts";
import { finding, printReport, report } from "../agents/skills/report.ts";
import { validateSkills } from "../agents/skills/validate.ts";
import { baseOption, changedPaths } from "../repository/pr/affected.ts";
import { repoRoot } from "../shared/repository/repository.ts";

type SkillOptions = {
  affected?: boolean;
  audit?: boolean;
  base?: string;
  dryRun?: boolean;
  external?: boolean;
  fix?: boolean;
  json?: boolean;
  root?: string;
  strict?: boolean;
};

function options(args: string[]) {
  const values = new Command("devtools check skills")
    .description("Check skills and the other documents agents read")
    .option("--root <path>", "Repository root", (path, previous?: string) => {
      if (!path.trim() || previous !== undefined)
        throw new Error("Provide a single nonempty --root path.");
      return path;
    })
    .addOption(baseOption())
    .option("--affected", "Check only what the changes can affect")
    .option("--external", "Also request external links")
    .option("--audit", "Include advisory checks and token counts")
    .option("--strict", "Fail on warnings")
    .option("--json", "Write a machine-readable report")
    .option("--fix", "Format frontmatter and Markdown, and fix lint problems")
    .option("--dry-run", "Preview changes with --fix")
    .configureOutput({ writeErr: () => {} })
    .exitOverride()
    .parse(args, { from: "user" })
    .opts<SkillOptions>();
  if (
    (values.dryRun && !values.fix) ||
    (values.fix && (values.json || values.strict || values.audit || values.external))
  ) {
    throw new Error(
      "Use --dry-run only with --fix. Keep reports, audits and strict checks read-only.",
    );
  }
  if (values.affected && (values.fix || values.root !== undefined)) {
    throw new Error("Use --affected without --fix or --root.");
  }
  return values;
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

function selection(values: SkillOptions) {
  const root = values.affected ? repoRoot : (values.root ?? process.cwd());
  const changed = values.affected ? changedPaths(values.base) : undefined;
  const owners = changed && changedOwners(root, changed);
  // Undefined owners mean an unknown or global change, so every document is checked.
  return { docs: selectDocs(root, owners && changed), owners, root };
}

async function repair(result: ReturnType<typeof validateSkills>, docs: string[], preview: boolean) {
  const entries = formatSkills(result, preview);
  const files = [...entries.files.map((file) => file.path), ...docs];
  for (const file of await fixMarkdown(entries.root, files, preview))
    console.log(`${preview ? "Would format" : "Formatted"} ${file} (Markdown)`);
  return preview ? entries : validateSkills(entries.root);
}

async function checkSkills(values: SkillOptions) {
  const { docs, owners, root } = selection(values);
  if (owners?.size === 0 && !docs.length) {
    console.info("No skill or doc changes");
    return 0;
  }
  let result = validateSkills(root, new Map(), owners);
  if (values.fix) result = await repair(result, docs, Boolean(values.dryRun));
  const audit = values.audit
    ? (await import("../agents/skills/audit.ts")).auditSkills(result)
    : undefined;
  const files = [...result.files.map((file) => file.path), ...docs];
  const retired = policy(result.root).retiredPackages ?? {};
  // A preview only lists what would change, so it reports no formatting failures.
  const tools = values.dryRun ? [] : await checkMarkdown(result.root, files, values.external);
  const findings = [...result.findings, ...validateDocs(result.root, docs, retired), ...tools];
  const output = report({ entries: result.entries, files, findings }, audit);
  if (!values.dryRun || output.totals.errors) printReport(output, values.json);
  return output.totals.errors || (values.strict && output.totals.warnings) ? 1 : 0;
}

export async function runSkills(args = process.argv.slice(2)) {
  try {
    return await checkSkills(options(args));
  } catch (error) {
    return reportFailure(args, error);
  }
}
if (import.meta.main) process.exitCode = await runSkills();
