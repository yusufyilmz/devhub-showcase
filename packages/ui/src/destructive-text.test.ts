import { readdirSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it } from "vitest";

const root = import.meta.dirname;
const componentFiles = readdirSync(root, { encoding: "utf8", recursive: true })
  .filter((file) => file.endsWith(".tsx") && !/\.(test|stories)\.tsx$/.test(file))
  .map((file) => join(root, file));

describe("destructive text colour", () => {
  it("uses the readable text role, not the fill colour", () => {
    // `--destructive` is a fill: as text it is about 3:1 on white.
    const offenders = componentFiles
      .filter((file) => /text-destructive(?![-\w])/.test(readFileSync(file, "utf8")))
      .map((file) => relative(root, file));

    expect(offenders).toEqual([]);
  });
});
