import fs from "node:fs";
import path from "node:path";

import { parse } from "@babel/parser";

import { exportTarget, localModule, sourceExports } from "../../lookup/repository.ts";
import { table } from "./table.ts";

interface Node {
  declaration?: Node | null;
  declarations?: { id: Node }[];
  exported?: Node;
  id?: Node | null;
  leadingComments?: { type: string; value: string }[] | null;
  local?: Node;
  name?: string;
  source?: { value: string } | null;
  specifiers?: Node[];
  type: string;
}

interface Row {
  exports: string[];
  figma: string;
  imports: string[];
  source: string;
  storybook: string;
}

const code = /\.[cm]?[jt]sx?$/;

function reader(directory: string) {
  return {
    identity: () => "",
    read(file: string) {
      const target = path.resolve(directory, file);
      const relative = path.relative(directory, target);
      if (relative.startsWith("..") || path.isAbsolute(relative)) return undefined;
      return fs.existsSync(target) && fs.statSync(target).isFile()
        ? fs.readFileSync(target, "utf8")
        : undefined;
    },
    root: directory,
    unresolved: 0,
  };
}
type Reader = ReturnType<typeof reader>;

function statements(files: Reader, file: string): Node[] {
  const content = files.read(file);
  if (content === undefined) return [];
  const plugins = /x$/.test(file) ? (["typescript", "jsx"] as const) : (["typescript"] as const);
  return parse(content, { plugins: [...plugins], sourceType: "module" }).program
    .body as unknown as Node[];
}

/** The first paragraph of a JSDoc block, as one line. */
function summary(node: Node): string {
  const comment = node.leadingComments?.filter(
    ({ type, value }) => type === "CommentBlock" && value.startsWith("*"),
  );
  const text = comment
    ?.at(-1)
    ?.value.split("\n")
    .map((line) => line.replace(/^\s*\*+ ?/, ""))
    .join("\n")
    .trim()
    .split(/\n\s*\n|\n@|^@/m)[0];
  return text?.replace(/\s+/g, " ").trim() ?? "";
}

function declares(node: Node, name: string): boolean {
  return node.id?.name === name || !!node.declarations?.some(({ id }) => id.name === name);
}

/** Follow re-exports and local aliases to the documented declaration. */
function description(files: Reader, file: string, name: string, seen = new Set<string>()): string {
  const key = `${file}#${name}`;
  if (seen.has(key)) return "";
  seen.add(key);
  const follow = (specifier: string, original: string) => {
    const target = localModule(files, file, specifier);
    return target ? description(files, target, original, seen) : "";
  };
  const nodes = statements(files, file);
  for (const node of nodes) {
    if (declares(node.declaration ?? node, name)) return summary(node);
    if (node.type !== "ExportNamedDeclaration") continue;
    const specifier = node.specifiers?.find((entry) => entry.exported?.name === name);
    if (!specifier) continue;
    const original = specifier.local?.name ?? name;
    return node.source
      ? follow(node.source.value, original)
      : description(files, file, original, seen);
  }
  for (const node of nodes) {
    if (node.type === "ImportDeclaration") {
      const imported = node.specifiers?.find((entry) => entry.local?.name === name);
      if (imported) return follow(node.source!.value, name);
    }
    if (node.type === "ExportAllDeclaration") {
      const found = follow(node.source!.value, name);
      if (found) return found;
    }
  }
  return "";
}

/** Components first, then other values; types only when an entry has nothing else. */
function ordered(names: string[]): string[] {
  const values = names.filter((name) => !name.startsWith("type ") && name !== "default");
  if (!values.length) return names.map((name) => name.replace(/^type /, ""));
  const component = (name: string) => /^[A-Z][a-z]/.test(name);
  return [...values.filter(component), ...values.filter((name) => !component(name))];
}

/** The stories and Code Connect files named after an export, next to the entry. */
function companion(directory: string, source: string, name: string, pattern: RegExp) {
  const folder = path.posix.dirname(source);
  const absolute = path.join(directory, folder);
  const file = fs
    .readdirSync(absolute)
    .find((entry) => entry.startsWith(`${name}.`) && pattern.test(entry));
  return file ? fs.readFileSync(path.join(absolute, file), "utf8") : undefined;
}

const slug = (value: string) =>
  value
    .replace(/([a-z\d])([A-Z])/g, "$1-$2")
    .toLowerCase()
    .replace(/[^a-z\d]+/g, "-")
    .replace(/^-|-$/g, "");

function storyLink(directory: string, source: string, name: string): string {
  const content = companion(directory, source, name, /\.stories\.[jt]sx?$/);
  const title = content?.match(/\btitle:\s*["']([^"']+)["']/)?.[1];
  const story = content?.match(/^export const (\w+)/m)?.[1];
  return title && story
    ? `[Story](http://localhost:6006/?path=/story/${slug(title)}--${slug(story)})`
    : "";
}

function figmaLink(directory: string, source: string, name: string): string {
  const content = companion(directory, source, name, /\.figma\.[jt]sx?$/);
  const url = content?.match(/https:\/\/(?:www\.)?figma\.com\/[^\s"')]+/)?.[0];
  return url ? `[Figma](${url})` : "";
}

function rows(directory: string, exports: unknown): Row[] {
  if (!exports) return [];
  const entries =
    typeof exports !== "object" || !Object.keys(exports).some((key) => key.startsWith("."))
      ? [[".", exports] as const]
      : Object.entries(exports);
  const files = reader(directory);
  const found = new Map<string, Row>();
  for (const [subpath, value] of entries) {
    const target = exportTarget(value);
    if (!target || !code.test(target) || subpath.includes("*")) continue;
    const source = path.posix.normalize(target);
    const existing = found.get(source);
    if (existing) {
      existing.imports.push(subpath);
      continue;
    }
    if (files.read(source) === undefined) {
      // An unbuilt `dist` target is expected. A missing source means the manifest is stale.
      if (source.startsWith("src/"))
        process.stderr.write(`Left out ${subpath}: ${source} does not exist.\n`);
      continue;
    }
    const names = ordered(sourceExports(files, source));
    if (!names.length) continue;
    // The export named after the entry leads the row.
    const plain = (value: string) => value.toLowerCase().replace(/[^a-z\d]/g, "");
    const last = plain(subpath.split("/").at(-1) ?? "");
    const lead = names.findIndex((entry) => plain(entry) === last);
    if (lead > 0) names.unshift(...names.splice(lead, 1));
    const [name = ""] = names;
    found.set(source, {
      exports: names,
      figma: figmaLink(directory, source, name),
      imports: [subpath],
      source,
      storybook: storyLink(directory, source, name),
    });
  }
  return [...found.values()];
}

/** `src/actions/button/index.ts` belongs to Actions; shallow entries share one table. */
function group(source: string): string {
  const parts = source.split("/");
  if (parts[0] !== "src" || parts.length < 3) return "";
  const folder = (parts[1] ?? "").replace(/^_+|_+$/g, "");
  return folder.charAt(0).toUpperCase() + folder.slice(1).replace(/-/g, " ");
}

/** Public entry points of a package, read from its manifest and sources. */
export function exportTables(
  directory: string,
  name: string,
  exports: unknown,
  /** The path from the catalog's folder back to the package, when they differ. */
  prefix = "",
): string {
  const all = rows(directory, exports);
  if (!all.length) return "";
  const files = reader(directory);
  const storybook = all.some((row) => row.storybook);
  const figma = all.some((row) => row.figma);
  const groups = new Map<string, Row[]>();
  for (const row of all) {
    const key = group(row.source);
    groups.set(key, [...(groups.get(key) ?? []), row]);
  }
  const columns = [
    "Name",
    "Description",
    "Import",
    "Also exports",
    "Source",
    ...(storybook ? ["Storybook"] : []),
    ...(figma ? ["Figma"] : []),
  ];
  const code = (value: string) => `\`${value}\``;
  return [...groups]
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([title, entries]) => {
      const body = table(
        columns,
        entries
          .sort((a, b) => a.exports[0]!.localeCompare(b.exports[0]!))
          .map((row) => {
            const [first = "", ...rest] = row.exports;
            return [
              // Underscores around a name read as Markdown emphasis.
              first.includes("__") ? code(first) : first,
              description(files, row.source, first),
              row.imports.map((subpath) => code(`${name}${subpath.slice(1)}`)).join(", "),
              rest.map(code).join(", "),
              `[Entry](${prefix}${row.source})`,
              ...(storybook ? [row.storybook] : []),
              ...(figma ? [row.figma] : []),
            ];
          }),
      );
      return title ? `### ${title}\n\n${body}` : body;
    })
    .join("\n\n");
}
