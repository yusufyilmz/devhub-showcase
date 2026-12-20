import { result } from "../health/result.ts";

function scanStyles(
  file: string,
  css: string,
  definitions: Map<string, string>,
  used: Set<string>,
) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, selector = ""] of text.matchAll(/(?:^|[;{}])\s*([^;{}]+)(?=\{)/g)) {
    if (selector.startsWith("@")) continue;
    for (const [name] of selector.matchAll(/\.-?[a-zA-Z_][\w-]*/g)) definitions.set(name, file);
  }
  for (const [, name] of text.matchAll(/(--[\w-]+)\s*:/g)) if (name) definitions.set(name, file);
  for (const [, name] of text.matchAll(/var\(\s*(--[\w-]+)/g)) if (name) used.add(name);
}

export function deadCss() {
  const definitions = new Map<string, string>();
  const used = new Set<string>();
  return {
    add(file: string, text: string) {
      if (file.endsWith(".css")) scanStyles(file, text, definitions, used);
      else for (const [word] of text.matchAll(/[\w-]+/g)) used.add(word);
    },
    finish() {
      const dead = Array.from(definitions)
        .filter(([name]) => !used.has(name.replace(/^\./, "")))
        .map(([name, file]) => `${file} ${name}`);
      return result(
        "dead-css",
        dead,
        "Possible unused classes and CSS variables. Dynamic names and external consumers need manual review.",
      );
    },
  };
}
