import { existsSync, globSync, lstatSync, readFileSync, realpathSync } from "node:fs";
import { dirname, isAbsolute, join, relative, resolve, sep } from "node:path";

import { parse } from "yaml";

/** Resolve from the caller, including when the CLI is installed outside the project. */
export function repositoryRoot(start = process.cwd()) {
  let current = resolve(start);
  let nearest: string | undefined;
  while (true) {
    if (
      ["pnpm-workspace.yaml", "repo-cli.json", ".ai/manifest.json", ".git"].some((file) =>
        existsSync(join(current, file)),
      )
    )
      return current;
    const manifest = join(current, "package.json");
    if (existsSync(manifest)) {
      nearest ??= current;
      if (
        !lstatSync(manifest).isSymbolicLink() &&
        JSON.parse(readFileSync(manifest, "utf8")).workspaces
      )
        return current;
    }
    const parent = dirname(current);
    if (parent === current) return nearest ?? resolve(start);
    current = parent;
  }
}
export const repoRoot = repositoryRoot();

export function workspacePatterns(root: string): string[] {
  const yaml = join(root, "pnpm-workspace.yaml");
  const manifest = join(root, "package.json");
  const file = existsSync(yaml) ? yaml : manifest;
  if (!existsSync(file)) return ["apps/*", "packages/*", "public-packages/*", "tools/*"];
  if (lstatSync(file).isSymbolicLink()) throw new Error("Symlinked workspace manifest");
  const raw = readFileSync(file, "utf8");
  const value = file === yaml ? parse(raw)?.packages : JSON.parse(raw).workspaces;
  const patterns = Array.isArray(value) ? value : value?.packages;
  if (patterns === undefined) return ["apps/*", "packages/*", "public-packages/*", "tools/*"];
  if (!Array.isArray(patterns) || !patterns.every((p) => typeof p === "string"))
    throw new Error("Invalid workspace package patterns");
  return patterns;
}

export function workspacePackageDirs(root: string, patterns = workspacePatterns(root)): string[] {
  const base = realpathSync(root);
  const included = new Set<string>();
  const excluded = new Set<string>();
  for (const entry of patterns) {
    const negative = entry.startsWith("!");
    const pattern = negative ? entry.slice(1) : entry;
    if (!pattern || isAbsolute(pattern) || pattern.includes("..") || pattern.includes("\\"))
      throw new Error(`Unsafe workspace pattern: ${entry}`);
    const matches = globSync(`${pattern.replace(/\/$/, "")}/package.json`, {
      cwd: base,
      exclude: ["**/node_modules/**", "**/.git/**", "**/.next/**", "**/dist/**"],
    });
    for (const file of matches) {
      const target = resolve(base, file);
      if (realpathSync(target) !== target || relative(base, target).startsWith(`..${sep}`))
        throw new Error(`Unsafe workspace manifest: ${file}`);
      (negative ? excluded : included).add(join(root, dirname(file)));
    }
  }
  return [...included].filter((dir) => !excluded.has(dir)).sort();
}
