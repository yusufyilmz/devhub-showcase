import { realpathSync } from "node:fs";
import { resolve } from "node:path";

import { parse } from "yaml";

import { object } from "../../lookup/markdown.ts";
import { type Block, parseBlocks } from "../../shared/blocks.ts";
import { read } from "../../shared/filesystem/read-file.ts";
import { replaceFile } from "../../shared/filesystem/replace-file.ts";
import { type DesignSettings, readSettings } from "../../shared/settings.ts";
import { loadTokens, type ReadToken, type ThemeData } from "./values.ts";

const file = "design.md";
const sections = ["colors", "spacing", "rounded"] as const;
type Section = (typeof sections)[number];

function settingsFor(root: string): DesignSettings {
  const design = readSettings(root).design;
  if (!design?.css || !object(design.themes))
    throw new Error("Add design.css and design.themes to repo-cli.json.");
  return design;
}

/** A theme adds its name as a suffix; the unnamed theme uses the CSS name alone. */
function entries(design: DesignSettings, section: Section, token: ReadToken) {
  const names = design[section] ?? [];
  const value = (theme: ThemeData, label: string, property: string) => {
    const found = token(theme, property);
    if (!found || found.includes("var("))
      throw new Error(`${property} has no value for ${label || "the default theme"}.`);
    return found;
  };
  if (section === "colors")
    return Object.entries(design.themes).flatMap(([theme, data]) =>
      names.map((name) => {
        const key = theme ? `${name}-${theme}` : name;
        return `${key}: "${value(data, theme, `--${name}`)}"`;
      }),
    );
  const base = design.themes[""] ?? Object.values(design.themes)[0] ?? {};
  const prefix = section === "spacing" ? "spacing" : "radius";
  return names.map((name) => {
    // "unit" is the base step, which has no suffix in CSS.
    const property = name === "unit" ? `--${prefix}` : `--${prefix}-${name}`;
    return `${name}: ${value(base, "", property)}`;
  });
}

function block(id: Section, lines: string[]): Block {
  const marker = (edge: string) => `  # mystudio:${file}:${edge} id=${id}`;
  const body = lines.map((line) => `  ${line}`);
  return { id, text: [marker("begin"), ...body, marker("end")].join("\n") };
}

/** Replaces existing blocks and puts a new one directly under its key. */
function fill(header: string, blocks: Block[]) {
  const segments = parseBlocks(header, file, sections, "yaml");
  let output = segments
    .map(({ id, text }) => blocks.find((next) => next.id === id)?.text ?? text)
    .join("");
  for (const { id, text } of blocks) {
    if (segments.some((segment) => segment.id === id)) continue;
    const key = new RegExp(`^${id}:[ \\t]*\\n`, "m");
    output = key.test(output)
      ? output.replace(key, (line) => `${line}${text}\n`)
      : `${output}${id}:\n${text}\n`;
  }
  return output;
}

/** Rejects a header that YAML cannot read, or that refers to a name it does not define. */
function validate(header: string) {
  let data: unknown;
  try {
    data = parse(header);
  } catch (error) {
    const reason = error instanceof Error ? error.message : String(error);
    throw new Error(
      `The DESIGN.md header is not valid YAML. Remove hand-written entries that a block now provides.\n${reason}`,
    );
  }
  if (!object(data)) throw new Error("The DESIGN.md header must be a YAML map.");
  for (const [, group = "", name = ""] of header.matchAll(/\{([a-z]+)\.([\w-]+)\}/g)) {
    const values = data[group];
    if (!object(values) || !(name in values))
      throw new Error(`The DESIGN.md header refers to missing {${group}.${name}}.`);
  }
}

export async function generateDesign(options: { check?: boolean; dryRun?: boolean; root: string }) {
  const root = realpathSync(options.root);
  const design = settingsFor(root);
  const previous = read(root, "DESIGN.md") ?? "";
  const parts = /^(---\n)([\s\S]*?\n)(---\n[\s\S]*)$/.exec(previous);
  if (!parts) throw new Error("DESIGN.md needs a YAML header between two --- lines.");
  const [, start = "", header = "", rest = ""] = parts;
  const token = await loadTokens([design.css].flat().map((file) => resolve(root, file)));
  const blocks = sections
    .filter((section) => design[section]?.length)
    .map((section) => block(section, entries(design, section, token)));
  const next = fill(header, blocks);
  validate(next);
  const output = `${start}${next}${rest}`;
  const changed = output !== previous;
  if (changed && !options.check && !options.dryRun)
    replaceFile(root, "DESIGN.md", previous, output);
  return { changed, output };
}
