import { readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname } from "node:path";
import { fileURLToPath } from "node:url";

/** Attributes that select a theme, such as { mode: "dark", theme: "studio" }. */
export type ThemeData = Record<string, string>;
export type ReadToken = (theme: ThemeData, name: string) => string;

interface Page {
  window: {
    document: { documentElement: { setAttribute(name: string, value: string): void } };
    getComputedStyle(element: object): { getPropertyValue(name: string): string };
  };
}

/** The project supplies the CSS tools, so they match the versions that build its styles. */
function tool<T>(entry: string, name: string): T {
  for (const from of [entry, fileURLToPath(import.meta.url)]) {
    try {
      return createRequire(from)(name) as T;
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code !== "MODULE_NOT_FOUND") throw error;
    }
  }
  throw new Error(`Install ${name} in this project to generate DESIGN.md values.`);
}

/** Picks the side of each light-dark(a, b) that the theme uses. */
function lightDark(value: string, dark: boolean): string {
  const start = value.indexOf("light-dark(");
  if (start < 0) return value;
  const open = start + "light-dark(".length;
  let comma = -1;
  let depth = 1;
  let end = open;
  for (; end < value.length; end++) {
    const character = value.charAt(end);
    if (character === "(") depth++;
    if (character === ")" && --depth === 0) break;
    if (character === "," && depth === 1 && comma < 0) comma = end;
  }
  const side = dark ? value.slice(comma + 1, end) : value.slice(open, comma);
  return lightDark(value.slice(0, start) + side.trim() + value.slice(end + 1), dark);
}

function format(value: string) {
  const size = /^(?:calc\(\s*)?([\d.]+)rem(?:\s*\*\s*([\d.]+)\s*\))?$/.exec(value);
  if (size) return `${Number(size[1]) * Number(size[2] ?? 1) * 16}px`;
  const rgb = /^rgb\(\s*(\d+)[ ,]+(\d+)[ ,]+(\d+)\s*\)$/.exec(value);
  if (!rgb) return value;
  return `#${rgb
    .slice(1)
    .map((channel) => Number(channel).toString(16).padStart(2, "0"))
    .join("")}`;
}

export async function loadTokens(files: string[]): Promise<ReadToken> {
  const [entry = ""] = files;
  const { compile } = tool<{
    compile(
      css: string,
      options: { base: string; onDependency(): void },
    ): Promise<{ build(candidates: string[]): string }>;
  }>(entry, "@tailwindcss/node");
  const { JSDOM } = tool<{ JSDOM: new (html: string) => Page }>(entry, "jsdom");
  // Several files compile as one sheet, in the order an app imports them.
  const source =
    files.length > 1
      ? files.map((file) => `@import ${JSON.stringify(file)};`).join("\n")
      : readFileSync(entry, "utf8");
  const compiled = await compile(source, {
    base: dirname(entry),
    onDependency() {},
  });
  const css = compiled.build([]);
  return (theme, name) => {
    // A fresh page per theme: attributes from another theme must not linger.
    const { window } = new JSDOM(`<style>${css}</style>`);
    const scope = window.document.documentElement;
    for (const [key, value] of Object.entries(theme)) scope.setAttribute(`data-${key}`, value);
    const raw = window.getComputedStyle(scope).getPropertyValue(name).trim();
    return format(lightDark(raw, theme.mode === "dark"));
  };
}
