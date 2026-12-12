import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { expect, test } from "vitest";

import { loadCsf } from "storybook/internal/csf-tools";

import { sectionLibrary } from "./section-library.ts";

test("section catalog links use IDs declared in the story source", () => {
  const links = sectionLibrary.flatMap((category) =>
    category.families.flatMap((family) => family.stories ?? []),
  );

  for (const { file, storyId } of links) {
    const fileName = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../../packages/ui_old/src",
      file,
    );
    const csf = loadCsf(readFileSync(fileName, "utf8"), {
      fileName,
      makeTitle: (title = "") => title,
    }).parse();

    expect(csf.meta.id, file).toBe(storyId.split("--")[0]);
    expect(
      csf.indexInputs.map((entry) => entry.__id),
      file,
    ).toContain(storyId);
  }
});
