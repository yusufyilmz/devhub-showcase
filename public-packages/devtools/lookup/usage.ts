import fs from "node:fs";
import path from "node:path";

import { withoutCatalogLookup } from "../generators/catalog/guidance.ts";
import { catalogOutputs } from "../generators/catalog/outputs.ts";
import { SKIP_DIR_NAMES } from "./artifact-paths.ts";
import { propsOf } from "./props.ts";
import type { LookupRecord, SymbolUsage } from "./types.ts";

const MAX_FILE_BYTES = 512 * 1024;
const SOURCE_FILE = /\.[cm]?[jt]sx?$/;
const DOC_FILE = /\.mdx?$/;
const TOKEN = /[A-Za-z_$][\w$]*/g;
const SPECIFIER = /(?:\bfrom\s*|\bimport\s*\(?\s*)["']([^"']+)["']/g;
const SKIP_PATHS = [
  /^docs\/evidence\//,
  /^\.agents\/plans\//,
  /(^|\/)(coverage|storybook-static)\//,
];
const SKILL_PATH = /^\.(?:agents|claude|cursor)\/skills\//;
const FIGMA_URL = /https:\/\/(?:www\.)?figma\.com\/[^\s"'`)<>]+/g;
const STORY_EXPORT = /^export const ([A-Za-z_$][\w$]*)/gm;

interface IndexedFile {
  path: string;
  specifiers: string[];
  /** Markdown only: names used in backticks or headings, which point at real guidance. */
  strong: Set<string>;
  tokens: Set<string>;
}

function walk(root: string, relative: string, visit: (file: string) => void) {
  for (const entry of fs.readdirSync(path.join(root, relative), { withFileTypes: true })) {
    const file = relative ? `${relative}/${entry.name}` : entry.name;
    if (entry.isDirectory() && !SKIP_DIR_NAMES.has(entry.name)) walk(root, file, visit);
    else if (entry.isFile() && !SKIP_PATHS.some((skip) => skip.test(file))) visit(file);
  }
}

function strongTokens(text: string): Set<string> {
  const emphasized = [...text.matchAll(/`([^`\n]+)`/g), ...text.matchAll(/^#{1,6} .*$/gm)];
  return new Set(emphasized.flatMap((match) => match[0].match(TOKEN) ?? []));
}

function indexFile(root: string, file: string, outputs: Set<string>): IndexedFile | undefined {
  const source = SOURCE_FILE.test(file);
  if (!source && !DOC_FILE.test(file)) return;
  const absolute = path.join(root, file);
  if (fs.statSync(absolute).size > MAX_FILE_BYTES) return;
  let text = fs.readFileSync(absolute, "utf8");
  if (isCatalog(file, outputs)) text = withoutCatalogLookup(text);
  if (path.basename(file) === "catalog.guide.md")
    text = text.replace(/^---\r?\n[\s\S]*?\r?\n---(?:\r?\n|$)/, "");
  return {
    path: file,
    specifiers: source ? Array.from(text.matchAll(SPECIFIER), (match) => match[1] as string) : [],
    strong: source ? new Set() : strongTokens(text),
    tokens: new Set(text.match(TOKEN)),
  };
}

const isCatalog = (file: string, outputs: Set<string>) =>
  path.posix.basename(file) === "CATALOG.md" || outputs.has(file);

/** One static pass over source and Markdown files. Nothing is imported or executed. */
export class UsageIndex {
  readonly files: IndexedFile[] = [];
  readonly outputs: Set<string>;
  readonly root: string;
  constructor(root: string) {
    this.root = root;
    this.outputs = new Set(catalogOutputs(root).values());
    walk(root, "", (file) => {
      const indexed = indexFile(root, file, this.outputs);
      if (indexed) this.files.push(indexed);
    });
  }
}

const noExtension = (file: string) => file.replace(/\.[cm]?[jt]sx?$/, "");
const compare = (a: string, b: string) => (a < b ? -1 : a > b ? 1 : 0);
const owner = (file: string) => file.split("/").slice(0, 2).join("/");

function relatesTo(file: IndexedFile, record: LookupRecord): boolean {
  const directory = path.posix.dirname(record.artifact);
  const target = noExtension(record.artifact);
  return file.specifiers.some((specifier) => {
    if (specifier === record.import) return true;
    if (!specifier.startsWith(".")) return false;
    const resolved = noExtension(path.posix.join(path.posix.dirname(file.path), specifier));
    return resolved === target || resolved === directory || resolved.startsWith(`${directory}/`);
  });
}

function symbolName(record: LookupRecord): string | undefined {
  const name = (record.export ?? "").replace(/^type\s+/, "").trim();
  return name && name !== "default" ? name : undefined;
}

type Bucket = "catalogs" | "docs" | "figma" | "skills" | "stories" | "tests" | "used";
function bucket(file: string, outputs: Set<string>): Bucket {
  if (!SOURCE_FILE.test(file)) {
    if (isCatalog(file, outputs)) return "catalogs";
    return SKILL_PATH.test(file) ? "skills" : "docs";
  }
  if (/\.stories\./.test(file)) return "stories";
  if (/\.figma\./.test(file)) return "figma";
  if (/\.(?:test|spec|node-test)\./.test(file)) return "tests";
  return "used";
}

type Found = Record<Bucket, string[]>;
function classify(index: UsageIndex, record: LookupRecord, name: string) {
  const directory = path.posix.dirname(record.artifact);
  const found: Found = {
    catalogs: [],
    docs: [],
    figma: [],
    skills: [],
    stories: [],
    tests: [],
    used: [],
  };
  const weak = new Set<string>();
  for (const file of index.files) {
    if (file.path === record.artifact || !file.tokens.has(name)) continue;
    const kind = bucket(file.path, index.outputs);
    if (!SOURCE_FILE.test(file.path)) {
      found[kind].push(file.path);
      if (!file.strong.has(name)) weak.add(file.path);
    } else if (file.path.startsWith(`${directory}/`)) {
      // Colocated stories, Code Connect files and tests belong to the symbol. Other code is internal.
      if (["stories", "figma", "tests"].includes(kind)) found[kind].push(file.path);
    } else if (relatesTo(file, record)) found.used.push(file.path);
  }
  // Files that name the symbol in code spans or headings come first. Passing mentions come last.
  const rank = (a: string, b: string) => Number(weak.has(a)) - Number(weak.has(b)) || compare(a, b);
  for (const [kind, list] of Object.entries(found))
    list.sort(kind === "docs" || kind === "skills" ? rank : compare);
  return { found, weak };
}

function hints(record: LookupRecord, found: Found, weak: Set<string>) {
  const result: string[] = [];
  const visual = record.audience === "UI" && record.kind === "value";
  if (visual && !found.stories.length) result.push("no Storybook file");
  if (visual && !found.figma.length) result.push("no Figma Code Connect file");
  if (!found.tests.length) result.push("no test mentions it");
  if (!found.used.length) result.push("not used outside its own folder");
  const guides = [...found.docs, ...found.skills];
  if (!guides.length) result.push("not mentioned in docs or skills");
  else if (guides.every((file) => weak.has(file)))
    result.push("docs and skills mention it only in passing");
  return result;
}

function ownFileDetails(index: UsageIndex, found: Found) {
  const read = (file: string) => fs.readFileSync(path.join(index.root, file), "utf8");
  const storyNames = [
    ...new Set(
      found.stories.flatMap((file) =>
        Array.from(read(file).matchAll(STORY_EXPORT), (m) => m[1] as string),
      ),
    ),
  ];
  const figmaLinks = [...new Set(found.figma.flatMap((file) => read(file).match(FIGMA_URL) ?? []))];
  return { figmaLinks, storyNames: storyNames.slice(0, MAX_STORY_NAMES) };
}

/**
 * A search page gets a compact summary because every field costs tokens. Passing a record id as
 * the query returns the full lists, the props and the story names and Figma links.
 */
export function symbolUsage(index: UsageIndex, record: LookupRecord, detail: boolean) {
  const name = symbolName(record);
  if (!name || name.length < 3) return undefined;
  const { found, weak } = classify(index, record, name);
  const base = {
    catalogs: found.catalogs.slice(0, 5),
    figma: found.figma.slice(0, 5),
    hints: hints(record, found, weak),
    stories: found.stories.slice(0, 5),
  };
  const owners = [...new Set(found.used.map(owner))].sort(compare);
  if (!detail) {
    return {
      ...base,
      counts: { docs: found.docs.length, skills: found.skills.length, tests: found.tests.length },
      usedIn: { count: found.used.length, owners },
    } satisfies SymbolUsage;
  }
  const cap = (list: string[]) => list.slice(0, 25);
  const props = propsOf(index.root, path.posix.dirname(record.artifact), name);
  return {
    ...base,
    ...ownFileDetails(index, found),
    docs: cap(found.docs),
    ...(props ? { props } : {}),
    skills: cap(found.skills),
    tests: cap(found.tests),
    usedIn: { count: found.used.length, files: cap(found.used), owners },
  } satisfies SymbolUsage;
}

const MAX_ENRICHED = 20;
const MAX_STORY_NAMES = 20;
/** Adds usage to symbol records without changing their ids or the cached inventory. */
export function withUsage(
  index: () => UsageIndex,
  records: LookupRecord[],
  detail: boolean,
): LookupRecord[] {
  const symbols = records.length > 0 && records.every((record) => record.id.startsWith("symbol:"));
  if (!symbols || records.length > MAX_ENRICHED) return records;
  const usageIndex = index();
  return records.map((record) => {
    const usage = symbolUsage(usageIndex, record, detail);
    return usage ? { ...record, usage } : record;
  });
}
