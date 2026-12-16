import { describe, expect, it } from "vitest";

import { id } from "../__mocks__/fixtures";
import {
  applySectionCommands,
  createSectionPreset,
  readSection,
  sectionReferences,
  serializeSection,
} from "./index";

function allocate(start = 1) {
  let n = start;
  return () => id(n++);
}
describe("Editable section presets", () => {
  it("round trips Olive Kitchen with independent name, heading, grid and two ordered actions", () => {
    const source = createSectionPreset({ kind: "services" }, allocate());
    expect(source.document).toMatchObject({
      content: [
        { kind: "text" },
        {
          children: [{ item: { title: "Private dining" } }, { item: { title: "Catering" } }],
          kind: "group",
          layout: "grid",
        },
      ],
      footer: { actions: [{ label: "Plan your event" }, { label: "See the menu" }] },
      header: { title: "Good food, shared together." },
      name: "Event options",
    });
    expect(source.document.theme).toBeUndefined();
    const grid = source.document.content[1];
    if (grid?.kind !== "group" || !grid.children[1]) throw new Error("Missing services");
    const copy = applySectionCommands(source, [
      { id: grid.id, settings: { layout: "stack" }, type: "layout" },
      {
        changes: { item: { title: "Office catering" }, kind: "service" },
        id: grid.children[1].id,
        type: "update",
      },
    ]);
    expect(sectionReferences(copy)).toEqual(sectionReferences(source));
    expect(readSection(serializeSection(copy))).toEqual(copy);
    expect(copy.document.footer).toEqual(source.document.footer);
    expect(copy.document.header).toEqual(source.document.header);
    expect(createSectionPreset({ kind: "services" }, allocate())).toEqual(source);
  });
  it("uses explicit assets for Gallery and mixed content and keeps FAQ items on layout switch", () => {
    const image = { alt: "Events", assetId: id(90) };
    for (const kind of ["gallery", "mixed"] as const) {
      const result = createSectionPreset({ images: [image], kind }, allocate());
      expect(sectionReferences(result).assetId).toContain(id(90));
      expect(readSection(serializeSection(result))).toEqual(result);
    }
    const faq = createSectionPreset({ kind: "faq" }, allocate());
    const block = faq.document.content[0];
    if (block?.kind !== "faq") throw new Error("Missing FAQ");
    expect(
      applySectionCommands(faq, [
        { changes: { kind: "faq", layout: "tabs" }, id: block.id, type: "update" },
      ]).document.content[0],
    ).toMatchObject({ items: block.items, layout: "tabs" });
  });
});
