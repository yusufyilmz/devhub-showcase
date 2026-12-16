import { describe, expect, it } from "vitest";

import * as edits from "./page-edits";

const original = "10000000-0000-4000-8000-000000000001";
const sectionId = "10000000-0000-4000-8000-000000000002";
const document = { body: "Hello", kind: "text", schemaVersion: 1 } as const;
const presentation = { surface: "plain", variant: "prose", width: "reading" } as const;
const base = {
  document: {
    layout: "split-scroll",
    placements: [{ id: original, presentation, region: "aside", sectionId, visible: true }],
    schemaVersion: 1,
    title: "Home",
  },
  sections: [{ document, id: sectionId }],
} as const;

describe("PageForge page edits", () => {
  it("duplicates a section with new IDs and allows editing and removing it independently", () => {
    expect("applyPageForgeEdits" in edits).toBe(true);
    const result = edits.applyPageForgeEdits(
      structuredClone({
        ...base,
        document: { ...base.document, placements: [...base.document.placements] },
        sections: [...base.sections],
      }),
      [{ index: 0, placementId: original, type: "duplicate" }],
    );
    const duplicate = result.document.placements[0]!;
    expect(duplicate.id).not.toBe(original);
    expect(duplicate.sectionId).not.toBe(sectionId);
    expect(result.document.placements[1]?.sectionId).toBe(sectionId);
    const updated = edits.applyPageForgeEdits(result, [
      { placementId: duplicate.id, section: { ...document, body: "Copy" }, type: "edit" },
      { index: 1, placementId: duplicate.id, region: "hero", type: "move" },
      { placementId: original, type: "remove" },
      { index: 0, presentation, region: "main", section: document, type: "add" },
    ]);
    expect(updated.document.placements.map((placement) => placement.region)).toEqual([
      "main",
      "hero",
    ]);
    expect(
      updated.sections.find((item) => item.id === duplicate.sectionId)?.document,
    ).toMatchObject({ body: "Copy" });
    expect(updated.sections.find((item) => item.id === sectionId)).toBeUndefined();
  });

  it("requires explicit region migration when switching to Flow", () => {
    const snapshot = {
      ...base,
      document: { ...base.document, placements: [...base.document.placements] },
      sections: [...base.sections],
    };
    expect(() =>
      edits.applyPageForgeEdits(snapshot, [
        { layout: "flow", relocateAside: false, type: "layout" },
      ]),
    ).toThrow();
    const result = edits.applyPageForgeEdits(snapshot, [
      { layout: "flow", relocateAside: true, type: "layout" },
    ]);
    expect(result.document.placements).toEqual([
      { ...base.document.placements[0], region: "main" },
    ]);
    expect(result.sections).toEqual(snapshot.sections);
  });
});
