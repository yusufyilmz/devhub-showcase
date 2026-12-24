import { existsSync } from "node:fs";
import { join, relative, sep } from "node:path";

import { projectPath } from "./repository/project.ts";
import { repoRoot } from "./repository/repository.ts";
import { readSettings } from "./settings.ts";

const defaults = join(import.meta.dirname, "../config");

/** Project-owned inputs such as design snapshots have no bundled fallback. */
export function projectConfigPath(name: string, root = repoRoot) {
  const directory = readSettings(root).checkConfigDirectory ?? "tools/configs";
  return projectPath(root, join(directory, name));
}

/** Resolve each check independently so a project can override just one preset. */
export function configFile(name: string, root = repoRoot, fallback = join(defaults, name)) {
  const local = projectConfigPath(name, root);
  if (existsSync(local)) return local;
  // Staged checks read the indexed copy when the CLI is part of the checkout.
  const bundled = relative(repoRoot, fallback);
  if (
    root !== repoRoot &&
    !bundled.startsWith("..") &&
    !bundled.split(sep).includes("node_modules")
  ) {
    const source = join(root, bundled);
    if (existsSync(source)) return source;
  }
  return fallback;
}
