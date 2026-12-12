import { describe, expect, it } from "vitest";

import type { Indexer } from "storybook/internal/types";

import { withSectionLibrary } from "../.storybook/section-library-indexer";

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
