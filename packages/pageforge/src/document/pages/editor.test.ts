import { describe, expect, it } from "vitest";

import { type PageForgePageDraft, pageForgePageDraftSchema } from "@internal/types/page";

import {
  createStarterSection,
  insertPageSection,
  placementFor,
  removeSection,
  sectionFromBlock,
  updateSection,
} from "./editor";

describe("Page editor", () => {
  it("starts without authored content and ignores revoked gallery images", () => {
    const asset = { bytes: 42, id: crypto.randomUUID(), label: "Garden" };
    const gallery = createStarterSection(
      [
        { ...asset, id: crypto.randomUUID(), status: "revoked" },
        { ...asset, status: "approved" },
      ],
      "gallery",
    );
    expect(gallery.document.content).toMatchObject([
      { images: [{ alt: "Garden", assetId: asset.id }], kind: "gallery" },
    ]);
    expect(createStarterSection([], "blank").document).toEqual({
      content: [],
      kind: "composition",
      schemaVersion: 2,
    });
  });
  it("wraps a single registered block in its own editable section and rejects recursive inputs", () => {
    const page: PageForgePageDraft = {
      document: { groups: [], schemaVersion: 2, title: "About" },
      sections: [],
    };
    const block = { body: "One block", id: crypto.randomUUID(), kind: "text" };
    const single = sectionFromBlock(block);
    insertPageSection(page, single);
    expect(pageForgePageDraftSchema.parse(page)).toEqual(page);
    expect(page.document.groups[0]?.slots).toHaveLength(1);
    expect(single.document.content).toMatchObject([{ body: block.body, kind: "text" }]);
    expect(single.document.content[0]?.id).not.toBe(block.id);
    expect(page.sections[0]?.id).toBe(single.id);
    expect(() => sectionFromBlock(single)).toThrow();
    expect(() => sectionFromBlock({ ...block, kind: "script" })).toThrow();
    expect(() => sectionFromBlock({ ...block, children: [single], kind: "group" })).toThrow();
  });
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
    const rowId = page.document.groups[0]!.id;
    insertPageSection(page, right, { rowId, side: "right" });
    const slotId = page.document.groups[0]!.slots[1]!.id;
    insertPageSection(page, next, { rowId, side: "inside", slotId });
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

  it("rejects deleted insertion and section targets without changing the draft", () => {
    const page: PageForgePageDraft = {
      document: { groups: [], schemaVersion: 2, title: "Projects" },
      sections: [],
    };
    const first = createStarterSection([], "text");
    const second = createStarterSection([], "faq");
    insertPageSection(page, first);
    const rowId = page.document.groups[0]!.id;
    const slotId = page.document.groups[0]!.slots[0]!.id;
    removeSection(page, first.id);
    insertPageSection(page, second);
    const before = structuredClone(page);
    expect(() => insertPageSection(page, first, { rowId, side: "inside", slotId })).toThrow();
    expect(() => insertPageSection(page, first, { rowId, side: "below" })).toThrow();
    expect(() => updateSection(page, first)).toThrow();
    expect(() => removeSection(page, first.id)).toThrow();
    expect(page).toEqual(before);
  });
});
