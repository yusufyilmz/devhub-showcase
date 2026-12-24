import { isAbsolute, relative, resolve } from "node:path";

import { ResolverFactory } from "oxc-resolver";

import type { Violation } from "./check.ts";

export function createImportChecker(root: string, packageAlias?: string) {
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

    // Keep aliases inside the importing workspace. Package aliases are opt-in
    // because published JavaScript and declarations must resolve them too.
    const sourceRoot = file
      .replaceAll("\\", "/")
      .match(/^(apps|packages|public-packages)\/[^/]+\/src\//);
    if (!sourceRoot) return [];
    const prefix = sourceRoot[1] === "apps" ? "@/" : packageAlias;
    if (!prefix) return [];
    const suffix = relative(resolve(root, sourceRoot[0]), target).replaceAll("\\", "/");
    if (isAbsolute(suffix) || suffix === ".." || suffix.startsWith("../")) return [];
    const stem = suffix.replace(/\.[cm]?[jt]sx?$/, "");
    const candidates = [stem.replace(/\/index$/, ""), stem]
      .map((name) => `${prefix}${name}`)
      .filter((name) => name.length < specifier.length && lookup(name) === target);
    const replacement = candidates[0];
    if (!replacement) return [];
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
