import { settings } from "../../shared/settings.ts";
import { result } from "./result.ts";

const colors =
  "bg|text|border(?:-[trblxyse])?|ring|ring-offset|outline|fill|stroke|from|via|to|divide|shadow|inset-shadow|inset-ring|accent|caret|decoration|placeholder|drop-shadow|text-shadow";

// Tailwind reads these variables through utilities. Longer namespaces come first.
const utilities: [namespace: string, prefix: RegExp][] = (
  [
    ["--drop-shadow-", "drop-shadow"],
    ["--inset-shadow-", "inset-shadow"],
    ["--text-shadow-", "text-shadow"],
    ["--font-weight-", "font"],
    ["--backdrop-blur-", "backdrop-blur"],
    ["--animate-", "animate"],
    ["--aspect-", "aspect"],
    ["--blur-", "blur|backdrop-blur"],
    ["--breakpoint-", "max|min|max-w|min-w"],
    ["--color-", colors],
    ["--container-", "w|max-w|min-w|basis|columns|size|inline|max-inline|min-inline|max|min"],
    ["--ease-", "ease"],
    ["--font-", "font"],
    ["--leading-", "leading"],
    ["--perspective-", "perspective"],
    ["--radius-", "rounded(?:-[a-z]{1,2})?"],
    ["--shadow-", "shadow"],
    ["--spacing-", "[a-z][a-z-]*"],
    ["--text-", "text"],
    ["--tracking-", "tracking"],
  ] as const
).map(([namespace, prefix]) => [namespace, new RegExp(`^-?(?:${prefix})-$`)]);

// Screen and container variants use the size alone, such as `md:` and `@lg:`.
const variants = new Map([
  ["--breakpoint-", ""],
  ["--container-", "@"],
]);

function usedByUtility(name: string, used: Set<string>, words: string[]) {
  const [namespace, prefix] = utilities.find(([item]) => name.startsWith(item)) ?? [];
  if (!namespace || !prefix) return false;
  const value = name.slice(namespace.length);
  const variant = variants.get(namespace);
  if (variant !== undefined && used.has(variant + value)) return true;
  return words.some((word) => word.endsWith(value) && prefix.test(word.slice(0, -value.length)));
}

/** Patterns for names such as `--clr-${value}-600`. One-word prefixes match too much to be useful. */
function runtimeNames(text: string) {
  return Array.from(text.matchAll(/[\w-]+(?:\$\{[^{}]*\}[\w-]*)+/g), ([template]) =>
    template.split(/\$\{[^{}]*\}/),
  )
    .filter(([prefix = ""]) => /^(?:--\w+|[a-zA-Z]\w*-\w[\w-]*)-$/.test(prefix))
    .map((parts) => new RegExp(`^${parts.join("[\\w-]+")}$`));
}

function scanStyles(
  file: string,
  css: string,
  definitions: Map<string, string>,
  used: Set<string>,
) {
  const text = css.replace(/\/\*[\s\S]*?\*\//g, "");
  for (const [, name] of text.matchAll(/var\(\s*(--[\w-]+)/g)) if (name) used.add(name);
  for (const [, applied = ""] of text.matchAll(/@apply\s+([^;}]+)/g))
    for (const [word] of applied.matchAll(/[\w-]+/g)) used.add(word);
  // Module classes are read through the imported object, so only their variables count here.
  if (file.endsWith(".module.css")) return;
  for (const [, selector = ""] of text.matchAll(/(?:^|[;{}])\s*([^;{}]+)(?=\{)/g)) {
    if (selector.startsWith("@")) continue;
    for (const [name] of selector.matchAll(/\.-?[a-zA-Z_][\w-]*/g)) definitions.set(name, file);
  }
  for (const [, name] of text.matchAll(/(--[\w-]+)\s*:/g)) if (name) definitions.set(name, file);
}

export function deadCss(
  external = settings.health?.externalClasses ?? [],
  kept = settings.health?.keptCss ?? [],
) {
  const isKept = (name: string) =>
    kept.some((entry) =>
      entry.endsWith("*") ? name.startsWith(entry.slice(0, -1)) : name === entry,
    );
  const definitions = new Map<string, string>();
  const used = new Set<string>();
  const patterns = new Map<string, RegExp>();
  return {
    add(file: string, text: string) {
      if (file.endsWith(".css")) {
        scanStyles(file, text, definitions, used);
        return;
      }
      // A name that only a test mentions is still unused.
      if (/\.(?:test|spec)\.[mc]?[jt]sx?$/.test(file)) return;
      for (const [word] of text.matchAll(/[\w-]+/g)) used.add(word);
      for (const [, size] of text.matchAll(/@(?:max-|min-)?(\w+)(?=[:/])/g)) used.add(`@${size}`);
      for (const pattern of runtimeNames(text)) patterns.set(pattern.source, pattern);
    },
    finish() {
      const words = Array.from(used);
      const runtime = Array.from(patterns.values());
      const dead = Array.from(definitions)
        .filter(([definition]) => {
          if (isKept(definition)) return false;
          const name = definition.replace(/^\./, "");
          if (used.has(name) || runtime.some((pattern) => pattern.test(name))) return false;
          return definition.startsWith(".")
            ? !external.some((prefix) => name.startsWith(prefix))
            : !usedByUtility(name, used, words);
        })
        .map(([name, file]) => `${file} ${name}`);
      return result(
        "css",
        dead,
        "Possible unused classes and CSS variables. Review names used outside this repository before removing them.",
      );
    },
  };
}
