import { readFileSync, realpathSync } from "node:fs";
import { isAbsolute, join, relative } from "node:path";

import { parse } from "yaml";

import { code } from "../../generators/catalog/table.ts";
import { object } from "../../lookup/markdown.ts";
import { type Block, mergeBlocks, parseBlocks } from "../../shared/blocks.ts";
import { read } from "../../shared/filesystem/read-file.ts";
import { replaceFile } from "../../shared/filesystem/replace-file.ts";
import { renderHbs } from "../../shared/render-hbs.ts";
import { discover } from "./discover.ts";

const template = readFileSync(new URL("./templates/template.hbs", import.meta.url), "utf8");
const rulesFile = ".agents/rules.yaml";
const file = "agents.md";
const ids = [...template.matchAll(/:begin id=([a-z0-9-]+) -->/g)].map((match) => match[1] ?? "");
const fields = new Set([
  "project",
  "ownership",
  "dependencies",
  "session",
  "setup",
  "examples",
  "constraints",
  "process",
  "conventions",
  "gates",
  "testing",
  "pullRequests",
  "reading",
]);

function projectRules(raw: string | undefined) {
  const values: Record<string, string> = {};
  const data: unknown = raw === undefined ? {} : parse(raw);
  if (!object(data) || (raw !== undefined && !Object.keys(data).length))
    throw new Error(`Expected project rules in ${rulesFile}`);
  for (const [field, value] of Object.entries(data)) {
    if (field === "skillRoutes" || field === "skipTopics") continue;
    if (!fields.has(field) || typeof value !== "string" || !value.trim())
      throw new Error(`Invalid ${rulesFile} field: ${field}`);
    values[field] = value.trim();
  }
  return { routes: data.skillRoutes, skipped: skippedTopics(data.skipTopics), values };
}

function skippedTopics(value: unknown = []) {
  if (!Array.isArray(value)) throw new Error(`skipTopics in ${rulesFile} must be a list`);
  const unknown = value.find((id) => !ids.includes(id));
  if (unknown !== undefined)
    throw new Error(`Unknown topic in skipTopics: ${unknown}. Use one of ${ids.join(", ")}.`);
  return new Set<string>(value);
}

const common: Record<string, string> = {
  agents: "Refresh AGENTS.md",
  build: "Build the project",
  dev: "Start development",
  lint: "Run the linter",
  lookup: "Search repository references",
  storybook: "Start Storybook",
  test: "Run tests",
  typecheck: "Check types",
};
const gates = [
  "check:quick",
  "lint",
  "typecheck",
  "test",
  "check",
  "verify:affected",
  "verify",
  "verify:full",
  "build",
];

function commands(root: string, run: string, scripts: Record<string, unknown>) {
  const settings = JSON.parse(read(root, "repo-cli.json") ?? "{}");
  const configured: unknown = settings.agents?.commands;
  if (configured !== undefined && !object(configured))
    throw new Error("agents.commands must map script names to labels");
  const rows: string[] = [];
  for (const [name, label] of Object.entries(configured ?? common)) {
    if (
      !/^[a-zA-Z0-9][\w:.-]*$/.test(name) ||
      typeof label !== "string" ||
      !label.trim() ||
      /[\r\n]/.test(label)
    )
      throw new Error(`Invalid agents.commands entry: ${name}`);
    if (!Object.hasOwn(scripts, name) || typeof scripts[name] !== "string") {
      if (configured) throw new Error(`Unknown script in agents.commands: ${name}`);
      continue;
    }
    rows.push(`- ${code(`${run} ${name}`)} — ${label}`);
  }
  return rows.join("\n") || "See [package.json](package.json) for available scripts.";
}

function render(root: string, raw: string | undefined, repo = root) {
  const { values, routes, skipped } = projectRules(raw);
  const { run, scripts, sections } = discover(root, routes, repo);
  const daily = commands(root, run, scripts);
  // Daily Commands already explains its own scripts, so list only the remaining checks.
  const checks = gates
    .filter(
      (name) =>
        typeof scripts[name] === "string" && !daily.includes(`- ${code(`${run} ${name}`)} `),
    )
    .map((name) => code(`${run} ${name}`));
  const blocks: Record<string, string> = {
    ...sections,
    ...values,
    commands: daily,
    constraints:
      values.constraints ??
      "Preserve unrelated changes and keep credentials out of source control and logs.",
    conventions:
      values.conventions ??
      "Follow the nearest implementation and its tests. Keep public interfaces and callers in sync.",
    docs: sections.docs || "Check the nearest README for setup and usage.",
    process:
      values.process ??
      (sections.skills
        ? "Choose the task that matches the change. Read the linked skill before editing."
        : "No repository skills were found."),
    pullRequests: [sections.pullRequestLink, values.pullRequests].filter(Boolean).join("\n\n"),
    session:
      values.session ??
      "Confirm the project root and inspect the working tree. Read scoped instructions before editing.",
    verification: checks.length
      ? `Other checks: ${checks.join(", ")}.`
      : "Verify the changed behavior and report any checks you could not run.",
  };
  const guide = renderHbs(template, blocks).replace(/\n{3,}/g, "\n\n");
  const topics = parseBlocks(guide, file, ids).filter(
    (segment): segment is Block => !!segment.id && !skipped.has(segment.id),
  );
  // The first block says where edits belong, and records that rules were used.
  const [first] = topics;
  if (first) first.text = first.text.replace("\n", `\n${raw ? rulesNote : defaultNote}\n`);
  return topics;
}

// The single generated chunk written by earlier versions.
const header = "<!-- Generated by cli-agents. ";
const end = "<!-- END:generated-agents -->";
const rulesNote = "<!-- Edit .agents/rules.yaml and source metadata, not the marked blocks. -->";
const defaultNote = "<!-- Create .agents/rules.yaml to customize the marked blocks. -->";

type Options = { adopt?: boolean; check?: boolean; dryRun?: boolean; repo?: string; root: string };

function compose(previous: string, rules: string | undefined, options: Options) {
  const usedRules = previous.startsWith(`${header}Edit `) || previous.includes(rulesNote);
  if (usedRules && !rules)
    throw new Error("Restore .agents/rules.yaml before regenerating AGENTS.md.");
  const blocks = render(options.root, rules, options.repo);
  const fresh = blocks.map((block) => block.text).join("\n\n");
  if (previous.startsWith(header)) {
    const index = previous.indexOf(end);
    if (index < 0)
      throw new Error("Missing end marker in AGENTS.md. Restore it before regenerating.");
    return fresh + (previous.slice(index + end.length) || "\n");
  }
  const segments = parseBlocks(previous, file, ids);
  if (segments.some((segment) => segment.id)) return mergeBlocks(segments, blocks, ids);
  if (!previous) return `${fresh}\n`;
  if (!options.dryRun && !(options.adopt && rules?.trim())) {
    throw new Error(
      "AGENTS.md is hand-written. Move its rules to .agents/rules.yaml, preview with --dry-run, then use --adopt once.",
    );
  }
  // Preserve trailing tool-managed instructions when migrating a hand-written guide.
  const offset = previous.search(/^<!-- BEGIN:[^\n]+-->/m);
  return offset < 0 ? `${fresh}\n` : `${fresh}\n\n${previous.slice(offset)}`;
}

/** A root inside the repository shares its lockfile and pin. Any other root stands alone. */
export function repositoryFor(repo: string, root: string) {
  const real = realpathSync(root);
  const path = relative(realpathSync(repo), real);
  // Readers refuse symlinked paths, so an outside root must be passed in resolved form.
  return path === "" || (!path.startsWith("..") && !isAbsolute(path)) ? repo : real;
}

/** The repository guide plus each folder listed in repo-cli.json as agents.roots, unless one root is requested. */
export function agentRoots(repo: string, requested?: string) {
  if (requested !== undefined) return [requested];
  const value: unknown = JSON.parse(read(repo, "repo-cli.json") ?? "{}").agents?.roots ?? [];
  if (
    !Array.isArray(value) ||
    value.some(
      (item) => typeof item !== "string" || item.startsWith("/") || item.split("/").includes(".."),
    )
  )
    throw new Error("agents.roots must list project-relative folders");
  return [repo, ...value.map((item: string) => join(repo, item))];
}

export function generateAgents(options: Options) {
  const root = realpathSync(options.root);
  const previous = read(root, "AGENTS.md") ?? "";
  const rules = read(root, rulesFile);
  const output = compose(previous, rules, { ...options, root });
  const changed = output !== previous;
  if (changed && !options.check && !options.dryRun)
    replaceFile(root, "AGENTS.md", previous, output);
  return { changed, output };
}
