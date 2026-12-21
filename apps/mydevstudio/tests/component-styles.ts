import { globSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { relative, resolve } from "node:path";

import { type BuildOptions, build, type Plugin } from "esbuild";

// Split on separators that sit outside parentheses and attribute brackets.
function splitTopLevel(selector: string, separator: RegExp) {
  const parts: string[] = [];
  let depth = 0;
  let current = "";

  for (const char of selector) {
    if (char === "(" || char === "[") depth += 1;
    if (char === ")" || char === "]") depth -= 1;
    if (depth === 0 && separator.test(char)) {
      if (current.trim()) parts.push(current.trim());
      current = "";
      continue;
    }
    current += char;
  }

  if (current.trim()) parts.push(current.trim());
  return parts;
}

const classPattern = /\.-?[a-zA-Z_][\w-]*/g;
const hasClass = /\.-?[a-zA-Z_]/;
const contextPseudo = /:(?:not|has)\([^)]*\)/g;

// A rule applies only where every class in its selector is used, such as
// `.library-section.section-type-plans` or `.about-intro .eyebrow`. A selector scoped
// by an element or attribute (`:root[data-theme] .eyebrow`) only restyles a class.
function classScopes(css: string) {
  const rules = css.replace(/\/\*[\s\S]*?\*\//g, "").matchAll(/(?:^|[;{}])\s*([^;{}]+)(?=\{)/g);
  const scopes = new Map<string, string[]>();

  for (const [, selectorList = ""] of rules) {
    if (selectorList.startsWith("@")) continue;
    for (const selector of splitTopLevel(selectorList, /,/)) {
      const [scope = ""] = splitTopLevel(selector, /[\s>+~]/);
      if (!hasClass.test(scope.replace(contextPseudo, ""))) continue;
      const classes = Array.from(
        selector.replace(contextPseudo, "").matchAll(classPattern),
        ([name]) => name.slice(1),
      );
      scopes.set([...new Set(classes)].sort().join(" "), [...new Set(classes)]);
    }
  }

  return [...scopes.values()];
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

  return stylesheets.flatMap(({ file, scopes }) => {
    if (cssInputs.has(file)) return [];
    const used = scopes.filter((classes) => classes.every((className) => tokens.has(className)));
    return [...new Set(used.flat())].map((className) => ({ className, file }));
  });
}

type ComponentStylesheet = { file: string; scopes: readonly (readonly string[])[] };

interface StylesheetAuditOptions extends Pick<BuildOptions, "stdin"> {
  entryPoints?: string[];
  globalEntry?: string;
  root: string;
  stylesheetFiles: readonly string[];
}

const workspaceStyles: Plugin = {
  name: "workspace-styles",
  setup(builder) {
    builder.onResolve({ filter: /^@mydevstudio\/ui\// }, (args) => {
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
  const stylesheets = [...new Set(stylesheetFiles)].map((file) => ({
    file,
    scopes: classScopes(readFileSync(file, "utf8")),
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
