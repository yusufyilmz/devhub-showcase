import { relative, resolve } from "node:path";

import { ResolverFactory } from "oxc-resolver";

import type { Violation } from "./check.ts";

export function createImportChecker(root: string) {
  const resolver = new ResolverFactory({
    conditionNames: ["types", "import", "default"],
    extensionAlias: {
      ".cjs": [".cts", ".cjs"],
      ".js": [".ts", ".tsx", ".js"],
      ".mjs": [".mts", ".mjs"],
    },
    extensions: [".ts", ".tsx", ".mts", ".cts", ".js", ".jsx", ".mjs", ".cjs", ".d.ts", ".json"],
    tsconfig: "auto",
  });

  return (file: string, specifier: string): (Violation & { replacement?: string })[] => {
    if (!specifier.startsWith("./") && !specifier.startsWith("../")) return [];
    if (/[?#]/.test(specifier) || /\.(?![cm]?[jt]sx?$)[a-z0-9]+$/i.test(specifier)) return [];
    const absolute = resolve(root, file);
    if (!resolver.findTsconfigSync(absolute)) return [];
    const lookup = (name: string) => resolver.resolveFileSync(absolute, name).path;
    const target = lookup(specifier);
    if (!target)
      return [
        {
          file,
          message: `Unresolved relative import: ${specifier}`,
          rule: "relative-import",
          severity: "error",
        },
      ];
    if (!specifier.startsWith("../../../")) return [];

    // Only suggest aliases within the same application's source tree.
    const app = file.replaceAll("\\", "/").match(/^apps\/[^/]+\/src\//)?.[0];
    if (!app) return [];
    const suffix = relative(resolve(root, app), target).replaceAll("\\", "/");
    if (suffix === ".." || suffix.startsWith("../")) return [];
    const replacement = `@/${suffix.replace(/\.[cm]?[jt]sx?$/, "")}`;
    if (replacement.length >= specifier.length || lookup(replacement) !== target) return [];
    return [
      {
        file,
        message: `Prefer ${replacement} over ${specifier}`,
        replacement,
        rule: "deep-relative-import",
        severity: "warning",
      },
    ];
  };
}
