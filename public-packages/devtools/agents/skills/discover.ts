import fs from "node:fs";
import path from "node:path";

import { discoverDocs } from "../../checks/links/discover.ts";
import type { SkillSettings } from "../../shared/settings.ts";
import { type Finding, finding } from "./report.ts";

export const skillRoot = ".agents/skills";
const stat = (file: string) => fs.lstatSync(file, { throwIfNoEntry: false });

function validAlias(value: unknown) {
  return (
    typeof value === "string" &&
    /^[.\w-]+\/skills$/.test(value) &&
    !value.startsWith("../") &&
    !value.startsWith("./")
  );
}
export function policy(root: string): SkillSettings {
  const file = path.join(root, "repo-cli.json");
  const info = stat(file);
  if (info && !info.isFile()) throw new Error("Invalid settings file");
  const settings = info ? (JSON.parse(fs.readFileSync(file, "utf8")).skills ?? {}) : {};
  if (typeof settings !== "object" || Array.isArray(settings))
    throw new Error("Invalid skills configuration");
  for (const list of [settings.requiredAliases, settings.optionalAliases]) {
    if (list !== undefined && (!Array.isArray(list) || !list.every(validAlias)))
      throw new Error("Invalid skill aliases");
  }
  const retired = settings.retiredPackages ?? {};
  if (
    typeof retired !== "object" ||
    Array.isArray(retired) ||
    !Object.values(retired).every((v) => typeof v === "string")
  )
    throw new Error("Invalid retired packages");
  return settings;
}

function checkAlias(root: string, alias: string, required: boolean) {
  const file = path.join(root, alias);
  const parent = stat(path.dirname(file));
  if (parent && !parent.isDirectory()) return false;
  const info = stat(file);
  if (!info) return !required;
  if (!info.isSymbolicLink()) return false;
  try {
    return fs.realpathSync(file) === path.join(root, skillRoot);
  } catch {
    return false;
  }
}

function managedNames(directory: string) {
  const ignore = path.join(directory, ".gitignore");
  if (!stat(ignore)?.isFile()) return new Set<string>();
  const block = fs.readFileSync(ignore, "utf8").match(/^# pnpm\r?\n([\s\S]*?)^# pnpm end/m)?.[1];
  return new Set(block?.split(/\r?\n/).map((name) => name.replace(/^\//, "")));
}

function checkAliases(root: string, settings: SkillSettings, findings: Finding[]) {
  const required = new Set(settings.requiredAliases);
  for (const alias of new Set([
    ...required,
    ...(settings.optionalAliases ?? [".claude/skills", ".cursor/skills", ".codex/skills"]),
  ])) {
    if (!checkAlias(root, alias, required.has(alias)))
      findings.push(
        finding(
          alias,
          "alias",
          "Invalid or missing editor link.",
          "Link this path to .agents/skills.",
        ),
      );
  }
}

export function discover(root: string, settings: SkillSettings) {
  const directory = path.join(root, skillRoot);
  const findings: Finding[] = [];
  const folders: string[] = [];
  const entries = new Set<string>();
  if (!stat(path.dirname(directory))?.isDirectory() || !stat(directory)?.isDirectory()) {
    findings.push(
      finding(
        skillRoot,
        "root",
        "Missing canonical skill directory.",
        "Create a real .agents/skills directory.",
      ),
    );
    return { entries, files: [], findings };
  }
  checkAliases(root, settings, findings);
  const managed = managedNames(directory);
  for (const item of fs.readdirSync(directory, { withFileTypes: true })) {
    const folder = path.join(directory, item.name);
    const relative = path.relative(root, folder);
    if (item.isSymbolicLink()) {
      const target = path.resolve(directory, fs.readlinkSync(folder));
      if (managed.has(item.name) && target.startsWith(path.join(root, "node_modules") + path.sep))
        continue;
      findings.push(
        finding(
          relative,
          "symlink",
          "Unexpected symlink in skill inventory.",
          "Use a real skill directory or a package-managed link.",
        ),
      );
      continue;
    }
    if (!item.isDirectory()) continue;
    folders.push(folder);
    const entry = path.join(folder, "SKILL.md");
    if (fs.readdirSync(folder).includes("SKILL.md") && stat(entry)?.isFile()) entries.add(entry);
    else
      findings.push(
        finding(
          `${relative}/SKILL.md`,
          "entry",
          "Missing canonical entry.",
          "Create a regular file named SKILL.md with exact casing.",
        ),
      );
  }
  if (!entries.size)
    findings.push(
      finding(
        skillRoot,
        "empty",
        "No canonical skills found.",
        "Add a folder with a SKILL.md entry.",
      ),
    );
  // Generated catalogs are searched, not read whole, so the size and wording rules do not apply.
  const files = folders.length
    ? discoverDocs(root, folders).filter((file) => path.basename(file) !== "CATALOG.md")
    : [];
  return { entries, files, findings };
}
