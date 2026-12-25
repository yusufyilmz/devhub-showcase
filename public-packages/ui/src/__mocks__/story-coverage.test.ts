import { existsSync, globSync, readFileSync, statSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const src = path.resolve(import.meta.dirname, "..");
const variantsStory =
  /^export (?:const|function) (?:\w*AllVariants|Variants|VariantMatrix|VariantStates|Gallery)\b/m;
// Nothing a story could show: an image the server renders, and scripts that only search engines read.
const notShown = new Set([
  "seo/ArticleSchema.tsx",
  "seo/JsonLd.tsx",
  "seo/SiteSchema.tsx",
  "seo/share-image.tsx",
]);

const files = globSync("**/*.{ts,tsx}", { cwd: src }).filter((file) => !file.includes(".test."));
const stories = files.filter((file) => file.endsWith(".stories.tsx"));
const read = (file: string) => readFileSync(path.join(src, file), "utf8");

function resolve(from: string, specifier: string) {
  const base = path.join(path.dirname(from), specifier);
  return [base, `${base}.ts`, `${base}.tsx`, `${base}/index.ts`, `${base}/index.tsx`].find(
    (file) => existsSync(path.join(src, file)) && statSync(path.join(src, file)).isFile(),
  );
}

function shownByStories() {
  const seen = new Set<string>();
  const queue = [...stories];
  for (let file = queue.pop(); file; file = queue.pop()) {
    if (seen.has(file)) continue;
    seen.add(file);
    for (const [, specifier] of read(file).matchAll(/(?:from|import\()\s*"(\.[^"]+)"/g)) {
      const next = specifier && resolve(file, specifier);
      if (next) queue.push(next);
    }
  }
  return seen;
}

describe("story coverage", () => {
  it("gives every story file a variants story", () => {
    expect(stories.filter((file) => !variantsStory.test(read(file)))).toEqual([]);
  });

  it("shows every component in a story", () => {
    const seen = shownByStories();
    const missing = files.filter(
      (file) =>
        file.endsWith(".tsx") && !/fixture/i.test(file) && !seen.has(file) && !notShown.has(file),
    );

    expect(missing).toEqual([]);
  });
});
