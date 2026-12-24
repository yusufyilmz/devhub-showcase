import { describe, expect, it } from "vitest";

import { pageForgePageDraftSchema } from "@internal/types/page";

import { createStartingLayout } from "./starting-layout";

describe("page creation", () => {
  it.each(["single", "split", "cover"])(
    "preserves empty %s slots without adding sample content",
    (layout) => {
      const { design } = createStartingLayout("About", { layout, sections: [] });
      expect(design.document.groups).toHaveLength(layout === "cover" ? 2 : 1);
      expect(design.document.groups[0]?.slots).toHaveLength(layout === "split" ? 2 : 1);
      expect(design.sections).toEqual([]);
      if (layout === "cover")
        expect(design.document.groups[0]).toMatchObject({ minHeight: "full", width: "bleed" });
    },
  );

  it("hydrates the ordered catalog variants with fresh IDs, retaining order within columns", () => {
    const selection = { layout: "split", sections: ["Hero", "Service list", "Contact"] };
    const { design } = createStartingLayout("Info", selection);
    const [left, right] = design.document.groups[0]?.slots ?? [];
    expect(left?.placements.map((p) => p.sectionId)).toEqual([design.sections[0]?.id]);
    expect(right?.placements.map((p) => p.sectionId)).toEqual(
      design.sections.slice(1).map((s) => s.id),
    );
    expect(design.sections[1]?.document).toMatchObject({
      content: expect.arrayContaining([expect.objectContaining({ collection: "list" })]),
    });
    expect(pageForgePageDraftSchema.parse(design)).toEqual(design);
    const again = createStartingLayout("Info", selection);
    expect(again.selection).toEqual(selection);
    expect(again.design.sections[0]?.id).not.toBe(design.sections[0]?.id);
  });

  it("rejects unknown layouts, unregistered sections, duplicate choices and injected document fields", () => {
    for (const selection of [
      { layout: "three", sections: [] },
      { layout: "single", sections: ["unknown"] },
      { layout: "single", sections: ["Hero", "Hero"] },
      { assetId: "foreign", layout: "split", sections: [] },
    ])
      expect(() => createStartingLayout("Work", selection)).toThrow();
  });
});
