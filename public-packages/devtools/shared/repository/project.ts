import { lstatSync } from "node:fs";
import { basename, dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

import { settings } from "../settings.ts";
import { repoRoot } from "./repository.ts";

/** Configured inputs and generated files stay inside the selected project, even through links. */
export function projectPath(root: string, value: string): string {
  if (typeof value !== "string" || !value.trim() || isAbsolute(value)) {
    throw new Error(`Unsafe project path: ${value}`);
  }
  const target = resolve(root, value);
  const local = relative(root, target);
  if (local === ".." || local.startsWith(`..${sep}`) || isAbsolute(local)) {
    throw new Error(`Unsafe project path: ${value}`);
  }
  let current = root;
  for (const part of local.split(sep)) {
    current = join(current, part);
    if (lstatSync(current, { throwIfNoEntry: false })?.isSymbolicLink()) {
      throw new Error(`Unsafe symlink in project path: ${value}`);
    }
  }
  return target;
}

export function hostDirectory() {
  const manifest = projectPath(repoRoot, settings.hostManifest ?? "package.json");
  if (basename(manifest) !== "package.json" || manifest === repoRoot) {
    throw new Error("Set hostManifest to a package.json path inside the project.");
  }
  return dirname(manifest);
}
