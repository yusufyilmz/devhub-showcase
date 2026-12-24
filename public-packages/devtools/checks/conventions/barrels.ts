import { dirname, posix } from "node:path";

import { isSupport, type Violation } from "./check.ts";

export type BarrelImport = { specifier: string; names: string[] };
export function inspectBarrel(
  file: string,
  entry: BarrelImport,
  files: ReadonlySet<string>,
  read: (file: string) => string | undefined,
  exportsOf: (source: string, target: string) => ReadonlySet<string>,
): { issue: Violation } | undefined {
  if (
    isSupport(file) ||
    /\/index\.[jt]sx?$/.test(file) ||
    !entry.specifier.startsWith(".") ||
    !entry.names.length
  )
    return;
  const target = posix.normalize(posix.join(dirname(file), entry.specifier));
  const resolved = [target, ...[".ts", ".tsx", ".js", ".jsx"].map((ext) => target + ext)].find(
    (candidate) => files.has(candidate),
  );
  if (
    !resolved ||
    isSupport(resolved) ||
    dirname(resolved) === dirname(file) ||
    /\/index\.[jt]sx?$/.test(resolved)
  )
    return;
  const folder = dirname(resolved);
  if (!folder.includes("/src/") || !file.includes("/src/")) return;
  const barrel = `${folder}/index.ts`;
  const issue = (rule: string, message: string): Violation => ({
    file,
    message,
    rule,
    severity: "warning",
  });
  if (!files.has(barrel))
    return { issue: issue("missing-barrel", `Review public entry point for ${entry.specifier}`) };
  const source = read(barrel);
  if (source === undefined) return;
  const names = exportsOf(source, resolved);
  if (!entry.names.every((name) => names.has(name)))
    return { issue: issue("barrel-imports", `Review public exports for ${entry.specifier}`) };
  // Avoid changing module evaluation or client/server boundaries automatically.
  return {
    issue: issue(
      "barrel-imports",
      `Prefer ${posix.relative(dirname(file), folder)} for ${entry.specifier}`,
    ),
  };
}
