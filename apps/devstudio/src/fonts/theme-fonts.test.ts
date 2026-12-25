// @vitest-environment node
import { globSync, readFileSync } from "node:fs";
import { createRequire } from "node:module";
import { dirname, relative, resolve } from "node:path";

import { describe, expect, it } from "vitest";

const app = resolve(import.meta.dirname, "../..");
const ui = resolve(app, "../../public-packages/ui/src");
const resolveFromApp = createRequire(resolve(app, "package.json")).resolve;

// Fonts that devices already have, so no app loads them.
const systemFonts = new Set(["Georgia", "Palatino"]);

const read = (file: string) => readFileSync(file, "utf8").replace(/\/\*[\s\S]*?\*\//g, "");

/** The first choice of every font stack. Later entries are fallbacks, and `var()` points elsewhere. */
function requestedFonts(css: string) {
  const stacks = css.matchAll(
    /(?:^|[{;\s])(?:--[\w-]*(?:font|family|display)[\w-]*|font-family)\s*:\s*([^;{}]+)/g,
  );
  return [...stacks].flatMap(([, stack = ""]) => {
    // Generic families are lowercase, so only quoted and capitalized names are real fonts.
    const name = stack.trim().match(/^(?:"([^"]+)"|'([^']+)'|([A-Z][\w-]*))/);
    return name ? [name[1] ?? name[2] ?? name[3] ?? ""] : [];
  });
}

/** Every family that a stylesheet and its local or Fontsource imports declare. */
function loadedFonts(file: string): string[] {
  const css = read(file);
  const declared = [...css.matchAll(/@font-face\s*\{[^}]*?font-family:\s*["']([^"']+)["']/g)].map(
    ([, name = ""]) => name,
  );
  const imports = [...css.matchAll(/@import\s+["']([^"']+)["']/g)].flatMap(([, target = ""]) => {
    if (target.startsWith(".")) return loadedFonts(resolve(dirname(file), target));
    return target.startsWith("@fontsource") ? loadedFonts(resolveFromApp(target)) : [];
  });
  return [...declared, ...imports];
}

describe("theme fonts", () => {
  it("loads every font that a shared theme asks for", () => {
    const loaded = new Set(loadedFonts(resolve(app, "src/styles/globals.css")));
    const requested = globSync("**/*.css", { cwd: ui }).flatMap((file) =>
      requestedFonts(read(resolve(ui, file))).map((font) => ({ file, font })),
    );
    expect(requested.length).toBeGreaterThan(0);

    const missing = requested
      .filter(({ font }) => !loaded.has(font) && !systemFonts.has(font))
      .map(
        ({ file, font }) =>
          `${font}, asked for in ${relative(app, resolve(ui, file))}: import it in src/fonts`,
      );
    expect([...new Set(missing)].sort()).toEqual([]);
  });
});
