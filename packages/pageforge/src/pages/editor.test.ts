import { describe, expect, it } from "vitest";

import { type PageForgePageDraft, pageForgePageDraftSchema } from "@shared/types/page";

import { createStarterSection, insertPageSection, placementFor, removeSection } from "./editor";

describe("Page editor", () => {
  it("preserves an unrelated split with an empty pinned slot during removal", () => {
    const page: PageForgePageDraft = {
      document: { groups: [], schemaVersion: 2, title: "Projects" },
      sections: [],
    };
    const first = createStarterSection([], "text");
    const second = createStarterSection([], "faq");
    insertPageSection(page, first);
    insertPageSection(page, second);
    const split = page.document.groups[0]!;
    const pin = crypto.randomUUID();
    split.slots.push({ id: pin, placements: [] });
    split.pinSlotId = pin;
    split.leftPercent = 40;
    const before = structuredClone(split);
    removeSection(page, second.id);
    expect(page.document.groups).toEqual([before]);
    expect(pageForgePageDraftSchema.safeParse(page).success).toBe(true);
  });
  it("keeps placements and sections aligned when adding and removing columns", () => {
    const page: PageForgePageDraft = {
      document: { groups: [], schemaVersion: 2, title: "Projects" },
      sections: [],
    };
    const left = createStarterSection([], "text");
    const right = createStarterSection([], "services");
    const next = createStarterSection([], "faq");
    insertPageSection(page, left);
    insertPageSection(page, right, { row: 0, side: "right" });
    insertPageSection(page, next, { row: 0, side: "inside", slot: 1 });
    const row = page.document.groups[0];
    if (!row) throw new Error("Missing row");
    expect(row.slots[1]?.placements.map((p) => p.sectionId)).toEqual([right.id, next.id]);
    row.leftPercent = 65;
    expect(pageForgePageDraftSchema.safeParse(page).success).toBe(true);
    removeSection(page, left.id);
    expect(placementFor(page, left.id)).toBeUndefined();
    expect(row.leftPercent).toBeUndefined();
    expect(row.slots).toHaveLength(1);
    expect(pageForgePageDraftSchema.safeParse(page).success).toBe(true);
  });
});
