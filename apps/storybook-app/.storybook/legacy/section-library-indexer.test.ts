import { readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it, test } from "vitest";

import { loadCsf } from "storybook/internal/csf-tools";
import type { Indexer } from "storybook/internal/types";

import { sectionLibrary } from "./section-library.ts";
import { withSectionLibrary } from "./section-library-indexer";

test("section catalog links use IDs declared in the story source", () => {
  const links = sectionLibrary.flatMap((category) =>
    category.families.flatMap((family) => family.stories ?? []),
  );

  for (const { file, storyId } of links) {
    const fileName = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../../../packages/ui_old/src",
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

const relative = "src/planning/event-calendar/EventCalendar.stories.tsx";

async function titleFor(file: string) {
  const indexer = {
    createIndex: async () => [{ exportName: "Default", title: "Original", type: "story" }],
  } as unknown as Indexer;
  const [wrapped] = withSectionLibrary([indexer]);
  const [entry] = (await wrapped?.createIndex(file, { makeTitle: () => "Original" })) ?? [];
  return entry?.title;
}

describe("withSectionLibrary", () => {
  it("moves a listed v1 story and leaves the v2 story with the same path alone", async () => {
    expect(await titleFor(`/repo/packages/ui_old/${relative}`)).toContain("Section Library/");
    expect(await titleFor(`/repo/packages/ui/${relative}`)).toBe("Original");
  });
});
