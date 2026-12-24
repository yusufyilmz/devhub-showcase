import { defineConfig } from "tsdown";

type LibraryConfigOptions = {
  entry?: string | string[];
  platform?: "browser" | "neutral" | "node";
  /** Emit declarations and one output file per source module, for packages with many public subpaths. */
  unbundle?: boolean;
};

const neverBundle = [
  /^@(?:internal|mystudio|shared)\//,
  /^next(\/|$)/,
  "react",
  "react-dom",
  "react/jsx-runtime",
];

/** Shared defaults for workspace libraries. Bundled libraries keep the single-entry defaults. */
export function defineLibraryConfig(options: LibraryConfigOptions = {}) {
  const unbundle = options.unbundle ?? false;
  return defineConfig({
    clean: true,
    deps: { neverBundle },
    // Bundled libraries keep types on TypeScript source (`typecheck`). Unbundled ones ship declarations.
    dts: unbundle,
    entry: options.entry ?? ["src/index.ts"],
    format: ["esm"],
    outExtensions: unbundle ? () => ({ dts: ".d.ts", js: ".js" }) : undefined,
    platform: options.platform ?? "node",
    unbundle,
  });
}
