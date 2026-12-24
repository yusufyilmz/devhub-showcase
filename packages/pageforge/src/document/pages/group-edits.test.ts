import { describe, expect, it } from "vitest";

import { pageForgePageDraftSchema } from "@internal/types/page";

import { id, services } from "../../__mocks__/fixtures";
import { sectionReferences } from "../sections/identity";
import { pageEditor } from "./editor";

const { applyGroupEdits, previewCollapse } = pageEditor;

function splitPage() {
  const section = services();
  section.document.anchor = "services";
  const placement = (n: number) => ({
    id: id(n),
    presentation: {
      padding: "roomy",
      surface: "plain",
      theme: { font: "mono" },
      variant: n === 11 ? "composition" : "prose",
      width: "reading",
    },
    sectionId: id(n - 10),
    visible: n !== 16,
  });
  return pageForgePageDraftSchema.parse({
    document: {
      groups: [
        {
          id: id(20),
          leftPercent: 35,
          pinSlotId: id(21),
          slots: [
            { id: id(21), placements: [placement(11)] },
            { id: id(22), placements: [placement(15), placement(16)], theme: { font: "serif" } },
          ],
        },
        { id: id(30), slots: [{ id: id(31), placements: [] }] },
      ],
      schemaVersion: 2,
      title: "Work",
    },
    sections: [
      section,
      ...[5, 6].map((n) => ({
        document: { body: String(n), kind: "text", schemaVersion: 1 },
        id: id(n),
      })),
    ],
  });
}

describe("Grouped page edits", () => {
  it("moves by placement ID across and within slots and restores all edits in one undo", () => {
    const page = splitPage();
    const move = { placementId: id(11), rowId: id(20), slotId: id(22), type: "move" } as const;
    const changed = applyGroupEdits(page, [
      { ...move, beforeId: id(16) },
      { ...move, beforeId: id(11), placementId: id(16) },
      { ...move, placementId: id(15) },
      { changes: { leftPercent: 60 }, rowId: id(20), type: "layout" },
      { changes: { padding: "tight" }, placementId: id(11), type: "presentation" },
      { beforeId: id(20), rowId: id(30), type: "moveRow" },
    ]);
    const [other, row] = changed.document.groups;
    expect(other).toEqual(page.document.groups[1]);
    expect(row?.pinSlotId).toBe(id(21));
    expect(row?.leftPercent).toBe(60);
    expect(row?.slots[0]?.placements).toEqual([]);
    expect(row?.slots[1]?.placements.map((p) => p.id)).toEqual([id(16), id(11), id(15)]);
    expect(row?.slots[1]?.placements[1]).toMatchObject({
      presentation: { padding: "tight", theme: { font: "mono" } },
      sectionId: id(1),
    });
    expect(changed.sections).toEqual(page.sections);
    const history = pageEditor.recordChange(pageEditor.createHistory(page), changed);
    expect(pageEditor.undo(history).present).toEqual(splitPage());
    expect(pageEditor.redo(pageEditor.undo(history)).present).toEqual(changed);
  });

  it("previews the complete collapse in reading order, retaining the chosen slot and hidden items", () => {
    const page = splitPage();
    const preview = previewCollapse(page, id(20), id(22));
    expect(preview.map((p) => p.id)).toEqual([id(11), id(15), id(16)]);
    expect(page).toEqual(splitPage());
    const result = applyGroupEdits(page, [{ rowId: id(20), slotId: id(22), type: "collapse" }]);
    expect(result.document.groups[0]).toEqual({
      id: id(20),
      slots: [{ id: id(22), placements: preview, theme: { font: "serif" } }],
    });
    expect(result.document.groups[1]).toEqual(page.document.groups[1]);
    expect(result.sections).toEqual(page.sections);
    expect(preview[2]?.visible).toBe(false);
    expect(() => previewCollapse(result, id(20), id(22))).toThrow();
  });

  it("copies nested and legacy content with fresh identities and independent local presentation", () => {
    const page = splitPage();
    const next = applyGroupEdits(page, [
      { placementId: id(11), type: "duplicate" },
      { placementId: id(16), type: "duplicate" },
    ]);
    const slots = next.document.groups[0]!.slots;
    const copy = slots[0]!.placements[1]!;
    const source = slots[0]!.placements[0]!;
    expect(copy.id).not.toBe(source.id);
    expect(copy.sectionId).not.toBe(source.sectionId);
    expect(copy.presentation).toEqual(source.presentation);
    copy.presentation.padding = "none";
    expect(source.presentation.padding).toBe("roomy");
    const duplicate = next.sections.find((s) => s.id === copy.sectionId);
    if (duplicate?.document.kind !== "composition") throw new Error("Missing copy");
    expect(duplicate.document.anchor).not.toBe("services");
    const originalIds = sectionReferences(services()).id;
    const ids = sectionReferences({ document: duplicate.document, id: duplicate.id }).id;
    expect(ids).toHaveLength(originalIds.length);
    expect(ids.every((key) => !originalIds.includes(key))).toBe(true);
    const legacy = slots[1]!.placements[2]!;
    expect(legacy.visible).toBe(false);
    expect(legacy.sectionId).not.toBe(id(6));
    expect(next.sections.find((s) => s.id === legacy.sectionId)?.document).toEqual(
      page.sections[2]?.document,
    );
  });

  it("inserts a new row and addresses its empty slot by ID in the same batch", () => {
    const page = splitPage();
    const group = { id: id(40), slots: [{ id: id(41), placements: [] }] };
    const result = applyGroupEdits(page, [
      { beforeId: id(30), group, sections: [], type: "insertGroup" },
      { placementId: id(11), rowId: id(40), slotId: id(41), type: "move" },
    ]);
    expect(group.slots[0]?.placements).toEqual([]);
    expect(result.document.groups[1]?.slots[0]?.placements).toEqual(
      page.document.groups[0]?.slots[0]?.placements,
    );
  });

  it("rejects deleted, cross-row and invalid targets without leaking a partial change", () => {
    const page = splitPage();
    const move = { placementId: id(11), rowId: id(20), slotId: id(22), type: "move" } as const;
    for (const edit of [
      { ...move, slotId: id(31) },
      { ...move, beforeId: id(99) },
      { ...move, placementId: id(99) },
      { rowId: id(99), type: "moveRow" },
      { rowId: id(20), slotId: id(31), type: "collapse" },
      { changes: { leftPercent: 110 }, rowId: id(20), type: "layout" },
      { changes: { variant: "prose" }, placementId: id(11), type: "presentation" },
    ] as const) {
      expect(() =>
        applyGroupEdits(page, [{ placementId: id(15), type: "duplicate" }, edit]),
      ).toThrow();
      expect(page).toEqual(splitPage());
    }
  });

  it("rejects an invalid operation even when a later change would mask the error", () => {
    const page = splitPage();
    expect(() =>
      applyGroupEdits(page, [
        { changes: { leftPercent: 101 }, rowId: id(20), type: "layout" },
        { changes: { leftPercent: 50 }, rowId: id(20), type: "layout" },
      ]),
    ).toThrow();
    expect(page).toEqual(splitPage());
  });

  it("clears local spacing without changing sibling overrides or the row surface", () => {
    const page = splitPage();
    const styled = applyGroupEdits(page, [
      {
        changes: { gap: "tight", minHeight: "half", surface: "gradient" },
        rowId: id(20),
        type: "layout",
      },
    ]);
    const reset = applyGroupEdits(styled, [
      { changes: { gap: undefined }, rowId: id(20), type: "layout" },
      { changes: { padding: undefined }, placementId: id(11), type: "presentation" },
    ]);
    const row = reset.document.groups[0]!;
    expect(row.gap).toBeUndefined();
    expect(row).toMatchObject({ minHeight: "half", surface: "gradient" });
    expect(row.slots[0]?.placements[0]?.presentation.padding).toBeUndefined();
    expect(row.slots[1]).toEqual(page.document.groups[0]?.slots[1]);
  });
});
