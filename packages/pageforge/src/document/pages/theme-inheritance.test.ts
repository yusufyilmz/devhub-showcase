import { describe, expect, it } from "vitest";

import { createSectionPreset } from "../sections/presets";
import { themeInheritance as inherit, type ThemeContext } from "./theme-inheritance";

function themeInheritance(
  input: ThemeContext,
  local: Parameters<typeof inherit>[1],
  block = false,
) {
  return inherit(input, local, block, (theme) => (theme.theme === "bloom" ? { font: "sans" } : {}));
}
function context(): ThemeContext {
  const section = createSectionPreset({ kind: "services" }, () => crypto.randomUUID());
  section.document.theme = { weight: "bold" };
  const group = section.document.content.find((item) => item.kind === "group");
  if (!group) throw new Error("Missing services");
  group.theme = { font: "mono" };
  return {
    blockId: group.children[0]?.id,
    page: {
      document: {
        groups: [
          {
            id: "row",
            slots: [
              {
                id: "column",
                placements: [
                  {
                    id: "placement",
                    presentation: { surface: "plain", variant: "composition", width: "contained" },
                    sectionId: section.id,
                    visible: true,
                  },
                ],
                theme: { mode: "light" },
              },
            ],
            theme: { spacing: "spacious" },
          },
        ],
        schemaVersion: 2,
        theme: { brand: "emerald", font: "sans" },
        title: "Welcome",
      },
      sections: [section],
    },
    section,
    site: { brand: "copper", font: "serif", mode: "dark", spacing: "compact" },
  };
}

describe("Builder theme inheritance", () => {
  it("uses the nearest parent of each setting without reading the edited layer", () => {
    const input = context();
    const page = themeInheritance({ ...input, section: undefined }, {});
    expect(page.values).toEqual(input.site);
    const section = themeInheritance(input, {});
    expect(section.sources).toMatchObject({
      brand: "page",
      font: "page",
      mode: "column",
      spacing: "row",
    });
    expect(section.values).toMatchObject({ font: "sans", mode: "light", spacing: "spacious" });
    const block = themeInheritance(input, {}, true);
    expect(block.sources).toMatchObject({ font: "group", weight: "section" });
    expect(block.values.font).toBe("mono");
  });
  it("follows row, column and placement by scope and preserves upstream motion limits", () => {
    const input = context();
    input.site.animation = "none";
    const row = input.page.document.groups[0];
    const column = row?.slots[0];
    const placement = column?.placements[0];
    if (!row || !column || !placement) throw new Error("Missing row");
    row.theme = { animation: "smooth", brand: "blue" };
    column.theme = { brand: "violet" };
    placement.presentation.theme = { brand: "pink" };
    const resolve = (parents: Parameters<typeof inherit>[4]) =>
      inherit(input, {}, false, () => ({}), parents);
    expect(resolve({}).sources.brand).toBe("page");
    expect(resolve({ row: row.theme }).sources.brand).toBe("row");
    expect(resolve({ column: column.theme, row: row.theme }).sources.brand).toBe("column");
    const section = themeInheritance(input, {});
    expect(section.sources).toMatchObject({ animation: "site", brand: "placement" });
    expect(section.values).toMatchObject({ animation: "none", brand: "pink" });
    const block = themeInheritance(input, {}, true);
    expect(block.sources).toMatchObject({ brand: "placement", font: "group", weight: "section" });
  });
  it("reveals preset values until the preset is cleared", () => {
    const input = context();
    const local = { font: "mono", theme: "bloom", weight: "semibold" } as const;
    expect(themeInheritance(input, local).sources.font).toBe("theme preset");
    const reset = { font: local.font, weight: local.weight };
    expect(themeInheritance(input, reset).sources.font).toBe("page");
    expect(local.theme).toBe("bloom");
  });
});
