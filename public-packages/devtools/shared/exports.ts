import type { Dirent } from "node:fs";
import { readdir, readFile, stat } from "node:fs/promises";
import path from "node:path";

import { generateExports } from "../generators/exports/generate.ts";
import { workspacePackageDirs } from "./repository/repository.ts";
import { readSettings } from "./settings.ts";

function isConditionMap(value: object) {
  return Object.keys(value).every((key) => !key.startsWith("."));
}

function collectTargets(value: unknown, targets: string[], label: string, errors: string[]) {
  if (value === null) return;
  if (typeof value === "string") {
    targets.push(value);
    return;
  }
  if (Array.isArray(value) || typeof value !== "object") {
    errors.push(`${label} must be a string, null, or condition object`);
    return;
  }
  for (const nested of Object.values(value)) {
    collectTargets(nested, targets, label, errors);
  }
}

function starCount(value: string) {
  return value.match(/\*/g)?.length ?? 0;
}

async function expandWildcard(packageDir: string, relativeTarget: string) {
  const parts = relativeTarget.split("/");
  const matches: string[] = [];

  async function visit(current: string, index: number): Promise<void> {
    const part = parts[index];
    if (part === undefined) {
      matches.push(current);
      return;
    }

    if (!part.includes("*")) {
      await visit(path.join(current, part), index + 1);
      return;
    }

    let entries: Dirent[];
    try {
      entries = await readdir(current, { withFileTypes: true });
    } catch {
      return;
    }

    const pattern = new RegExp(
      `^${part
        .split("*")
        .map((segment) => segment.replace(/[.*+?^${}()|[\]\\]/g, "\\$&"))
        .join("[^/]*")}$`,
    );

    for (const entry of entries) {
      if (!pattern.test(entry.name)) continue;
      await visit(path.join(current, entry.name), index + 1);
    }
  }

  await visit(packageDir, 0);
  return matches;
}

async function targetExists(packageDir: string, target: string) {
  const relative = target.slice(2);
  if (!relative.includes("*")) {
    try {
      return (await stat(path.join(packageDir, relative))).isFile();
    } catch {
      return false;
    }
  }

  const matches = await expandWildcard(packageDir, relative);
  const files = await Promise.all(
    matches.map(async (file) => {
      try {
        return (await stat(file)).isFile();
      } catch {
        return false;
      }
    }),
  );
  return files.some(Boolean);
}

function isAllowedTarget(target: string, allowed: string[]) {
  return allowed.some((prefix) =>
    prefix.endsWith("/") ? target.startsWith(prefix) : target === prefix,
  );
}

async function checkTarget(
  packageDir: string,
  name: string,
  specifier: string,
  target: string,
  allowed?: string[],
) {
  if (!target.startsWith("./") || target.includes("..")) {
    return [`Export target must be a relative file inside the package: ${target}`];
  }
  const errors: string[] = [];
  if (allowed && !isAllowedTarget(target, allowed)) {
    errors.push(`${name} ${specifier} is outside the configured public paths for ${name}`);
  }
  if (starCount(specifier) !== starCount(target)) {
    errors.push(`${name} ${specifier} -> ${target} has a different number of "*" wildcards`);
  }
  if (!(await targetExists(packageDir, target))) {
    const detail = target.includes("*") ? "matched no files" : "is missing";
    errors.push(`${name} ${specifier} -> ${target} ${detail}`);
  }
  return errors;
}

async function checkEntry(
  packageDir: string,
  name: string,
  specifier: string,
  value: unknown,
  allowed?: string[],
) {
  const errors: string[] = [];
  if (specifier !== "." && !specifier.startsWith("./"))
    errors.push(`Export key must start with "." : ${specifier}`);
  const targets: string[] = [];
  const label = `${name} ${specifier}`;
  if (typeof value === "object" && value && !Array.isArray(value) && !isConditionMap(value)) {
    errors.push(`${label} must use condition names for nested targets`);
  }
  collectTargets(value, targets, label, errors);
  if (targets.length === 0 && value !== null) {
    errors.push(`${name} ${specifier} does not point at a file`);
  }
  for (const target of targets) {
    errors.push(...(await checkTarget(packageDir, name, specifier, target, allowed)));
  }
  return errors;
}

async function checkPackage(
  packageDir: string,
  entries: [string, unknown][],
  name: string,
  allowed?: string[],
) {
  const errors: string[] = [];
  for (const [specifier, value] of entries) {
    errors.push(...(await checkEntry(packageDir, name, specifier, value, allowed)));
  }
  return errors;
}

export async function checkExports(root: string) {
  const packages = workspacePackageDirs(root);
  const settings = readSettings(root);
  const results: { name: string; errors: string[] }[] = [];
  const stale = new Set(
    generateExports({ check: true, root })
      .filter(({ changed }) => changed)
      .map(({ name }) => name),
  );
  for (const directory of packages.length ? packages : [root]) {
    const manifest: { name?: string; exports?: unknown } = JSON.parse(
      await readFile(path.join(directory, "package.json"), "utf8"),
    );
    if (manifest.exports == null) continue;
    const name = manifest.name ?? path.relative(root, directory);
    const field = manifest.exports;
    const entries: [string, unknown][] =
      typeof field === "object" &&
      !Array.isArray(field) &&
      (!Object.keys(field).length || !isConditionMap(field))
        ? Object.entries(field)
        : [[".", field]];
    const errors = await checkPackage(directory, entries, name, settings.exports?.[name]);
    if (stale.has(name))
      errors.push(`${name} exports are out of date. Run devtools generate exports.`);
    results.push({ errors, name });
  }
  return results;
}
