// Compares the visual effects of UI v2 components with their Figma masters and live (v1) versions.
// It matches class names, so a pass proves an effect is declared, not that it looks right.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { createConsoleUI } from "../shared/logger/console-ui.ts";

type AllowEntry = { component: string; effect: string; reason: string };
type Snapshot = {
  designLibraryReadOn?: string;
  fileKey: string;
  nodes: Record<string, string[]>;
  readOn: string;
};

const dataDir = path.join(path.dirname(fileURLToPath(import.meta.url)), "ui-effects");
const ignored = /\.(test|stories|figma(?:\.batch)?)\.tsx?$/;
const source = /\.(tsx?|css)$/;

/** Live sources that name matching cannot find: the v1 folder only exposes them through an index. */
const liveAliases: Record<string, string> = {
  "navigation/profile-menu:ProfileMenu": "navigation/profile-menu",
};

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

export function figmaGaps(figma: string[], code: ReturnType<typeof codeFlags>) {
  const gaps = { manual: [] as string[], missing: [] as string[], size: [] as string[] };
  for (const flag of figma) {
    if (flag === "shader") gaps.manual.push("shader");
    else if (flag === "s:custom") {
      if (!code.custom && !code.sizes.length) gaps.missing.push("shadow");
    } else if (flag.startsWith("s:")) {
      const absent = flag
        .slice(2)
        .split(",")
        .filter((size) => !code.sizes.includes(size));
      if (!absent.length) continue;
      const label = `shadow-${absent.join("/")}`;
      if (code.custom) gaps.manual.push(label);
      else if (code.sizes.length) gaps.size.push(`${label} (code: ${code.sizes.sort().join("/")})`);
      else gaps.missing.push(label);
    } else {
      const key = flag as keyof typeof effectNames;
      if (!code[key]) gaps.missing.push(effectNames[key]);
    }
  }
  gaps.missing.sort();
  return gaps;
}

export function liveFlags(text: string) {
  return {
    blur: /backdrop-blur|blur-|filter:\s*blur/.test(text),
    glow: /glow|drop-shadow|shadow-\[0_0/.test(text),
    gradient: /gradient|bg-linear|bg-radial|bg-conic/.test(text),
    motion: /transition|animate-|duration-|@keyframes|motion/.test(text),
    ring: /\bring-(?!offset)/.test(text),
    shadow: /\bshadow-(?!none)|box-shadow/.test(text),
  };
}

export function liveGaps(v1: ReturnType<typeof liveFlags>, v2: ReturnType<typeof liveFlags>) {
  return (Object.keys(v1) as (keyof typeof v1)[]).filter((key) => v1[key] && !v2[key]).sort();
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

function folderText(dir: string) {
  return fs
    .readdirSync(dir)
    .filter((name) => source.test(name) && !ignored.test(name))
    .map((name) => fs.readFileSync(path.join(dir, name), "utf8"))
    .join("");
}

/** A component's folder plus the folders it imports relatively. */
function componentText(dir: string, root: string) {
  const own = folderText(dir);
  const seen = new Set([dir]);
  let text = own;
  for (const [, specifier] of own.matchAll(/from "(\.\.?\/[^"]+)"/g)) {
    const target = path.resolve(dir, specifier ?? "");
    const folder =
      fs.existsSync(target) && fs.statSync(target).isDirectory() ? target : path.dirname(target);
    if (seen.has(folder) || !folder.startsWith(root) || !fs.existsSync(folder)) continue;
    seen.add(folder);
    text += folderText(folder);
  }
  return text;
}

const kebab = (name: string) => name.replace(/(?<!^)(?=[A-Z])/g, "-").toLowerCase();

function liveIndex(root: string) {
  const byName = new Map<string, string[]>();
  for (const file of walk(root)) {
    if (!source.test(file) || /\.(test|stories|figma)\./.test(file)) continue;
    const stem = path.basename(file).split(".")[0]?.toLowerCase() ?? "";
    const names =
      stem === "index" ? [stem, path.basename(path.dirname(file)).toLowerCase()] : [stem];
    for (const name of names) byName.set(name, [...(byName.get(name) ?? []), file]);
  }
  return byName;
}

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
        throw new Error(`Code Connect source outside packages/ui/src: ${source}`);
      }
      return { dir, name: component, url };
    }),
  );
}

export function audit(repo: string) {
  const v2 = path.join(repo, "packages/ui/src");
  const v1 = path.join(repo, "packages/ui_old/src");
  const snapshot: Snapshot = JSON.parse(
    fs.readFileSync(path.join(dataDir, "figma-snapshot.json"), "utf8"),
  );
  const allow: AllowEntry[] = JSON.parse(
    fs.readFileSync(path.join(dataDir, "allowlist.json"), "utf8"),
  );
  const byName = liveIndex(v1);
  const nodeIds: string[] = [];
  const rows = walk(v2)
    .filter((file) => file.endsWith(".figma.ts") || file.endsWith(".figma.batch.json"))
    .sort()
    .flatMap((file) => mappings(file, repo, v2))
    .map(({ dir, name, url }) => {
      const folder = path.relative(v2, dir);
      const component = `${folder}${folder.endsWith(`/${kebab(name)}`) ? "" : `:${name}`}`;
      const id = /node-id=(\d+)-(\d+)/.exec(url);
      const nodeId = id ? `${id[1]}:${id[2]}` : "";
      if (nodeId) nodeIds.push(nodeId);
      const text = componentText(dir, v2);
      const figma = figmaGaps(snapshot.nodes[nodeId] ?? [], codeFlags(text));

      const alias = liveAliases[`${folder}:${name}`];
      const base = name.split(".")[0] ?? name;
      const matches = alias
        ? walk(path.join(v1, alias)).filter(
            (f) => source.test(f) && !/\.(test|stories|figma)\./.test(f),
          )
        : [...(byName.get(kebab(base)) ?? []), ...(byName.get(base.toLowerCase()) ?? [])];
      const live = matches.length
        ? liveGaps(
            liveFlags([...new Set(matches)].map((f) => fs.readFileSync(f, "utf8")).join("")),
            liveFlags(folderText(dir)),
          )
        : [];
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
  ["D. Live (v1) has it, UI v2 does not", "live"],
] as const;

function main(args: string[]) {
  const repo = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../../..");
  const { nodeIds, rows, snapshot } = audit(repo);
  if (args.includes("--figma-script")) {
    const script = fs.readFileSync(path.join(dataDir, "figma-export.js"), "utf8");
    const page = args.includes("--design-library") ? "1174:1041" : null;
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

if (process.argv[1] === fileURLToPath(import.meta.url)) main(process.argv.slice(2));
