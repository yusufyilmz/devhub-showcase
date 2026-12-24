import fs from "node:fs";
import path from "node:path";

import { withoutCatalogLookup } from "./guidance.ts";

const fence = /^[ \t]*(`{3,}|~{3,})[^\n]*\n[\s\S]*?^[ \t]*\1[ \t]*$/gm;

/** Null targets are private, and a target without subpaths only describes the package root. */
function publicSubpaths(exports: unknown): string[] {
  if (exports === null || exports === undefined) return ["."];
  if (typeof exports !== "object" || Array.isArray(exports)) return ["."];
  const entries = Object.entries(exports);
  if (!entries.some(([key]) => key.startsWith("."))) return ["."];
  return entries.filter(([, target]) => target !== null).map(([key]) => key);
}

function isPublic(subpath: string, exported: string[]): boolean {
  if (exported.includes(subpath)) return true;
  const [prefix = "", wildcard] = subpath.split("*");
  if (wildcard !== undefined) return exported.some((key) => key.startsWith(prefix));
  return exported.some((key) => {
    const [start = "", end] = key.split("*");
    return (
      end !== undefined &&
      subpath.length > start.length + end.length &&
      subpath.startsWith(start) &&
      subpath.endsWith(end)
    );
  });
}

/** Imports and `src/` paths a guide names that the package no longer has. */
export function missingReferences(
  source: string,
  pkg: { directory: string; manifest: { exports?: unknown; name: string } },
): string[] {
  const { exports, name } = pkg.manifest;
  const exported = publicSubpaths(exports);
  const missing = new Set<string>();
  for (const [, reference = ""] of withoutCatalogLookup(source)
    .replace(fence, "")
    .matchAll(/`([^`\s]+)`/g)) {
    if (/[<{[]/.test(reference)) continue;
    if (reference === name || reference.startsWith(`${name}/`)) {
      if (!isPublic(`.${reference.slice(name.length)}`, exported)) missing.add(reference);
    } else if (reference.startsWith("src/") && !reference.includes("*")) {
      if (!fs.existsSync(path.join(pkg.directory, reference))) missing.add(reference);
    }
  }
  return [...missing];
}
