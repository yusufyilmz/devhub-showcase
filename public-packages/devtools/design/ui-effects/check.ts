// Compare the current UI with Figma and the component effects recorded before the migration.
// It matches class names, so a pass proves an effect is declared, not that it looks right.
import fs from "node:fs";
import path from "node:path";

import { configFile, projectConfigPath } from "../../shared/configs.ts";
import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { projectPath } from "../../shared/repository/project.ts";
import { readSettings } from "../../shared/settings.ts";

type AllowEntry = { component: string; effect: string; reason: string };
type Snapshot = {
  designLibraryReadOn?: string;
  fileKey: string;
  nodes: Record<string, string[]>;
  readOn: string;
};

const ignored = /\.(test|stories|figma(?:\.batch)?)\.tsx?$/;
const source = /\.(tsx?|css)$/;

export function codeFlags(text: string) {
  return {
    b: /backdrop-blur|backdrop-filter/.test(text),
    custom:
      /shadow-\[|shadow-\(|box-shadow|\bshadow\b(?!-)|shadow-(?:glow|soft|elevated|panel|card|overlay|floating)/.test(
        text,
      ),
    g: /gradient|bg-linear|bg-radial|bg-conic/.test(text),
    i: /inset-shadow|shadow-\[inset|inset[ _]0/.test(text),
    l: /(?<![-\w])blur-|filter:\s*blur/.test(text),
    m: /transition|animate-|duration-|motion|@keyframes/.test(text),
    sizes: [
      ...new Set([...text.matchAll(/\bshadow-(2xs|xs|sm|md|lg|xl|2xl)\b/g)].map((m) => m[1])),
    ],
  };
}

const effectNames = {
  b: "backdrop-blur",
  g: "gradient",
  i: "inset",
  l: "blur",
  m: "motion",
} as const;

type EffectGaps = { manual: string[]; missing: string[]; size: string[] };

function compareShadowSizes(flag: string, code: ReturnType<typeof codeFlags>, gaps: EffectGaps) {
  const absent = flag
    .slice(2)
    .split(",")
    .filter((size) => !code.sizes.includes(size));
  if (!absent.length) return;
  const label = `shadow-${absent.join("/")}`;
  if (code.custom) gaps.manual.push(label);
  else if (code.sizes.length) gaps.size.push(`${label} (code: ${code.sizes.toSorted().join("/")})`);
  else gaps.missing.push(label);
}

export function figmaGaps(figma: string[], code: ReturnType<typeof codeFlags>) {
  const gaps: EffectGaps = { manual: [], missing: [], size: [] };
  for (const flag of figma) {
    if (flag === "shader") gaps.manual.push("shader");
    else if (flag === "s:custom") {
      if (!code.custom && !code.sizes.length) gaps.missing.push("shadow");
    } else if (flag.startsWith("s:")) {
      compareShadowSizes(flag, code, gaps);
    } else {
      const key = flag as keyof typeof effectNames;
      if (!code[key]) gaps.missing.push(effectNames[key]);
    }
  }
  gaps.missing.sort();
  return gaps;
}

export function componentFlags(text: string) {
  return {
    blur: /backdrop-blur|blur-|filter:\s*blur/.test(text),
    glow: /glow|drop-shadow|shadow-\[0_0/.test(text),
    gradient: /gradient|bg-linear|bg-radial|bg-conic/.test(text),
    motion: /transition|animate-|duration-|@keyframes|motion/.test(text),
    ring: /\bring-(?!offset)/.test(text),
    shadow: /\bshadow-(?!none)|box-shadow/.test(text),
  };
}

export function baselineGaps(
  baseline: (keyof ReturnType<typeof componentFlags>)[],
  current: ReturnType<typeof componentFlags>,
) {
  return baseline.filter((key) => !current[key]).sort();
}

/** Removes the effects a component has a written reason to differ on. */
export function unlisted(component: string, effects: string[], allow: AllowEntry[]) {
  const accepted = new Set(
    allow.filter((entry) => entry.component === component).map((entry) => entry.effect),
  );
  return effects.filter((effect) => !accepted.has(effect.split(" ")[0] ?? effect));
}

function walk(dir: string): string[] {
  return fs.readdirSync(dir, { withFileTypes: true }).flatMap((entry) => {
    const target = path.join(dir, entry.name);
    if (entry.name === "node_modules") return [];
    return entry.isDirectory() ? walk(target) : [target];
  });
}

/** Only include the recipe selected by this component, never the entire theme. */
function materialStyles(text: string, css: string) {
  const materials = new Set(
    Array.from(text.matchAll(/data-material="([\w-]+)"/g), (match) => match[1]),
  );
  return Array.from(css.matchAll(/\[data-material="([\w-]+)"\]\s*\{([^{}]*)\}/g))
    .filter((match) => materials.has(match[1]))
    .map((match) => match[2])
    .join("\n");
}

function resolveStyleImport(target: string, file: string, dir: string, includeChildren: boolean) {
  const helper = [target, `${target}.ts`, `${target}.tsx`, `${target}.css`].find((candidate) =>
    fs.statSync(candidate, { throwIfNoEntry: false })?.isFile(),
  );
  const direct = path.dirname(file) === dir;
  // Direct file imports can carry a colocated stylesheet, as in AppearanceOptions.
  if (helper) return includeChildren || direct || !helper.endsWith(".tsx") ? helper : undefined;
  // Count direct visual children for the composed Figma specimen only.
  if (!includeChildren || !direct || /^index\.tsx?$/.test(path.basename(file))) return;
  return ["index.ts", "index.tsx"]
    .map((name) => path.join(target, name))
    .find((candidate) => fs.existsSync(candidate));
}

// Follow files that provide the component's styles, including side-effect CSS imports.
// A helper imported from a parent directory does not own every file in that directory.
function componentText(dir: string, root: string, includeChildren: boolean) {
  const seen = new Set<string>();
  const chunks: string[] = [];
  function visit(file: string) {
    if (seen.has(file) || ignored.test(file) || !source.test(file)) return;
    seen.add(file);
    const text = fs.readFileSync(file, "utf8");
    chunks.push(text);
    for (const [, specifier] of text.matchAll(/(?:from|import)\s*["'](\.\.?\/[^"']+)["']/g)) {
      if (!specifier) continue;
      const target = path.resolve(path.dirname(file), specifier);
      if (!target.startsWith(root + path.sep)) continue;
      const imported = resolveStyleImport(target, file, dir, includeChildren);
      if (imported) visit(imported);
    }
  }
  for (const name of fs.readdirSync(dir)) visit(path.join(dir, name));
  return chunks.join("\n");
}

const kebab = (name: string) => name.replace(/(?<!^)(?=[A-Z])/g, "-").toLowerCase();

type BatchGroup = { components: { component: string; source: string; url: string }[] };

function mappings(file: string, repo: string, root: string) {
  const text = fs.readFileSync(file, "utf8");
  if (file.endsWith(".figma.ts")) {
    return [{ dir: path.dirname(file), name: path.basename(file, ".figma.ts"), url: text }];
  }
  const batch: BatchGroup | BatchGroup[] = JSON.parse(text);
  return [batch].flat().flatMap(({ components }) =>
    components.map(({ component, source, url }) => {
      const dir = path.dirname(path.resolve(repo, source));
      if (dir !== root && !dir.startsWith(root + path.sep)) {
        throw new Error(`Code Connect source outside the UI directory: ${source}`);
      }
      return { dir, name: component, url };
    }),
  );
}

export function audit(repo: string) {
  // Data files are prefixed in the config directory, or grouped in its ui-effects/ folder.
  const read = (name: string) => {
    const flat = projectConfigPath(`ui-effects-${name}`, repo);
    const file = fs.existsSync(flat) ? flat : projectConfigPath(`ui-effects/${name}`, repo);
    return JSON.parse(fs.readFileSync(file, "utf8"));
  };
  const sourceRoot = projectPath(repo, readSettings(repo).uiSource ?? "src");
  const baseline: Record<string, (keyof ReturnType<typeof componentFlags>)[]> =
    read("component-baseline.json");
  const snapshot: Snapshot = read("figma-snapshot.json");
  const allow: AllowEntry[] = read("allowlist.json");
  const materials = path.join(sourceRoot, "styles/tokens/effects/materials.css");
  const recipes = fs.existsSync(materials) ? fs.readFileSync(materials, "utf8") : "";
  const nodeIds: string[] = [];
  const rows = walk(sourceRoot)
    .filter((file) => file.endsWith(".figma.ts") || file.endsWith(".figma.batch.json"))
    .sort()
    .flatMap((file) => mappings(file, repo, sourceRoot))
    .map(({ dir, name, url }) => {
      const folder = path.relative(sourceRoot, dir);
      const component = `${folder}${folder.endsWith(`/${kebab(name)}`) ? "" : `:${name}`}`;
      const id = /node-id=(\d+)-(\d+)/.exec(url);
      const nodeId = id ? `${id[1]}:${id[2]}` : "";
      if (nodeId) nodeIds.push(nodeId);
      const componentSource = componentText(dir, sourceRoot, true);
      const text = `${componentSource}\n${materialStyles(componentSource, recipes)}`;
      const figma = figmaGaps(snapshot.nodes[nodeId] ?? [], codeFlags(text));

      const live = baselineGaps(
        baseline[component] ?? [],
        componentFlags(componentText(dir, sourceRoot, false)),
      );
      return {
        component,
        live: unlisted(component, live, allow),
        manual: unlisted(component, figma.manual, allow),
        missing: unlisted(component, figma.missing, allow),
        size: unlisted(component, figma.size, allow),
      };
    });
  return { nodeIds: [...new Set(nodeIds)].sort(), rows, snapshot };
}

const sections = [
  ["A. Effect missing entirely", "missing"],
  ["B. Shadow present but a different size", "size"],
  ["C. Manual check", "manual"],
  ["D. Component effects missing since migration", "live"],
] as const;

export function checkEffects(repoRoot: string, figmaScript: boolean, designLibrary: boolean) {
  const { nodeIds, rows, snapshot } = audit(repoRoot);
  if (figmaScript) {
    const bundled = path.join(import.meta.dirname, "figma-export.js");
    const file = configFile("ui-effects/figma-export.js", repoRoot, bundled);
    const script = fs.readFileSync(file, "utf8");
    const page = designLibrary ? readSettings(repoRoot).figma?.pages?.[0] : null;
    if (designLibrary && !page)
      throw new Error("Set figma.pages[0] in repo-cli.json to the design library page ID.");
    process.stdout.write(
      `${script}\nreturn await exportEffects(${JSON.stringify(nodeIds)}, ${JSON.stringify(page)});\n`,
    );
    return;
  }
  const log = createConsoleUI("ui-effects");
  let open = 0;
  for (const [title, key] of sections) {
    const found = rows.filter((row) => row[key].length);
    log.info(`${title}: ${found.length}`);
    for (const row of found) log.info(`  ${row.component}: ${row[key].join(", ")}`);
    if (key !== "manual") open += found.length;
  }
  log.info(`${rows.length} components, Figma baseline of ${snapshot.readOn}`);
  if (snapshot.designLibraryReadOn)
    log.info(`Design Library refreshed ${snapshot.designLibraryReadOn}`);
  if (open > 0) process.exitCode = 1;
  else log.success("No unlisted effect gaps.");
}
