import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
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
  it.each(["gallery", "mixed"] as const)(
    "keeps %s artwork and order through every gallery layout",
    (kind) => {
      const images = [
        { alt: "Events", assetId: id(90), caption: "Private dining" },
        { alt: "Garden", assetId: id(91), caption: "Outdoor tables" },
      ];
      let result = createSectionPreset({ images, kind }, allocate());
      const block = result.document.content.find((node) => node.kind === "gallery");
      if (!block) throw new Error("Missing gallery");
      expect(block.images).toMatchObject(images);
      const original = sectionReferences(result);
      for (const layout of ["masonry", "carousel", "featured", "cards", "grid"] as const) {
        const edited = applySectionCommands(result, [
          { changes: { kind: "gallery", layout }, id: block.id, type: "update" },
        ]);
        result = readSection(serializeSection(edited));
        expect(sectionReferences(result)).toEqual(original);
        expect(result.document.content.find((node) => node.id === block.id)).toEqual({
          ...block,
          layout,
        });
      }
    },
  );

  it("keeps rich and plain FAQ items together across layout changes", () => {
    let faq = createSectionPreset({ kind: "faq" }, allocate());
    const block = faq.document.content[0];
    if (block?.kind !== "faq" || !block.items[0]) throw new Error("Missing FAQ");
    block.items[0].media = { alt: "Room plan", assetId: id(90) };
    block.items[0].links = [
      { destination: { anchor: "menu", type: "anchor" }, id: id(91), label: "Dinner menu" },
    ];
    for (const layout of ["tabs", "carousel", "accordion"] as const) {
      const edited = applySectionCommands(faq, [
        { changes: { kind: "faq", layout }, id: block.id, type: "update" },
      ]);
      faq = readSection(serializeSection(edited));
      expect(faq.document.content).toEqual([{ ...block, layout }]);
    }
  });
});
