import { globSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { relative, resolve } from "node:path";

import { type BuildOptions, build, type Plugin } from "esbuild";

function classSelectors(css: string) {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(?:^|[;{}])\s*([^;{}]+)(?=\{)/g);
  const classes = new Set<string>();

  for (const [, selector = ""] of rules) {
    if (selector.startsWith("@")) continue;
    for (const match of selector.matchAll(/\.-?[a-zA-Z_][\w-]*/g)) {
      classes.add(match[0].slice(1));
    }
  }

  return classes;
}

export function componentStyleFiles(source: string, exclude: string[] = []) {
  return globSync("**/*.css", {
    cwd: source,
    exclude: ["**/*.module.css", ...exclude],
  }).map((file) => resolve(source, file));
}

export function componentEntries(source: string) {
  return globSync("**/*.tsx", {
    cwd: source,
    exclude: ["**/*.test.tsx", "**/*.stories.tsx", "**/*.figma.tsx"],
  }).map((file) => resolve(source, file));
}

function uncoveredClasses(
  code: string,
  cssInputs: ReadonlySet<string>,
  stylesheets: readonly ComponentStylesheet[],
) {
  // Inspect the bundled literals so class names from imported style helpers count too.
  const literals = code.matchAll(/"((?:\\.|[^"\\])*)"|'((?:\\.|[^'\\])*)'|`((?:\\.|[^`\\])*)`/g);
  const tokens = new Set(
    Array.from(literals, ([, doubleQuoted, singleQuoted, template]) =>
      (doubleQuoted ?? singleQuoted ?? template ?? "").split(/(?:\s|\\[nrt])+/),
    ).flat(),
  );

  return stylesheets.flatMap(({ file, classes }) =>
    cssInputs.has(file)
      ? []
      : [...classes]
          .filter((className) => tokens.has(className))
          .map((className) => ({ className, file })),
  );
}

type ComponentStylesheet = { file: string; classes: ReadonlySet<string> };

interface StylesheetAuditOptions extends Pick<BuildOptions, "stdin"> {
  entryPoints?: string[];
  globalEntry?: string;
  root: string;
  stylesheetFiles: readonly string[];
}

const workspaceStyles: Plugin = {
  name: "workspace-styles",
  setup(builder) {
    builder.onResolve({ filter: /^@shared\/(?:ui|ui_old|theme)\// }, (args) => {
      const require = createRequire(resolve(args.resolveDir, "package.json"));
      return { path: require.resolve(args.path) };
    });
  },
};

export async function findMissingStyles({
  entryPoints = [],
  globalEntry,
  root,
  stylesheetFiles,
  stdin,
}: StylesheetAuditOptions) {
  const stylesheets = stylesheetFiles.map((file) => ({
    classes: classSelectors(readFileSync(file, "utf8")),
    file,
  }));
  const result = await build({
    absWorkingDir: root,
    bundle: true,
    entryPoints: globalEntry ? [...entryPoints, globalEntry] : entryPoints,
    external: ["/artwork/*"],
    format: "esm",
    jsx: "automatic",
    metafile: true,
    outbase: root,
    outdir: ".component-style-bundles",
    // Keep third-party packages and host-served artwork out of these isolated bundles.
    packages: "external",
    plugins: [workspaceStyles],
    stdin,
    write: false,
  });
  const { outputs } = result.metafile;
  const globalBundle = Object.values(outputs).find(
    ({ entryPoint }) => entryPoint && resolve(root, entryPoint) === globalEntry,
  );
  const globalCss = globalBundle?.cssBundle ? outputs[globalBundle.cssBundle] : undefined;
  const globalInputs = Object.keys(globalCss?.inputs ?? {});

  return result.outputFiles
    .flatMap(({ path, text }) => {
      const output = outputs[relative(root, path)];
      if (!output?.entryPoint || !path.endsWith(".js")) return [];
      if (resolve(root, output.entryPoint) === globalEntry) return [];
      const css = output.cssBundle ? outputs[output.cssBundle] : undefined;
      const cssInputs = new Set(
        [...globalInputs, ...Object.keys(css?.inputs ?? {})].map((file) => resolve(root, file)),
      );

      return uncoveredClasses(text, cssInputs, stylesheets).map(
        ({ className, file }) =>
          `${output.entryPoint} uses .${className} without loading ${relative(root, file)}`,
      );
    })
    .sort();
}
