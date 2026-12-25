import { globSync, readFileSync } from "node:fs";
import path from "node:path";

import { describe, expect, it } from "vitest";

const root = path.resolve(import.meta.dirname, "../../..");
// Everything the apps render. Fixtures, mocks and stories frame their own examples.
const sources = [
  "apps/devstudio/src",
  "apps/devportfolio/src",
  "packages/*/src",
  "public-packages/ui/src",
].flatMap((folder) => globSync(`${folder}/**/*.tsx`, { cwd: root }));

// A `main` written as JSX, or picked as a tag name.
const drawsMain = /^(?!\s*(\*|\/\/)).*(<main(\s|>|$)|\?\s*"(article|div|section)"\s*:\s*"main")/m;

describe("page landmarks", () => {
  it("leaves the only main of a page to PageLayout", () => {
    const owners = sources
      .filter((file) => !/\.(test|stories)\.|fixture|__mocks__/i.test(file))
      .filter((file) => drawsMain.test(readFileSync(path.join(root, file), "utf8")));

    expect(owners.sort()).toEqual(["public-packages/ui/src/layout/page-shell/PageLayout.tsx"]);
  });
});
