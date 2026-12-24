import { assert, describe, expect, it } from "vitest";

import { pageForgeSectionDraftSchema } from "@internal/types/page";

import { previewTheme, readAppearance, setSectionAppearance, spaceFor } from "./appearance";
import { initialSheet, place, removeCell, slots } from "./fixtures";
import { makeItem } from "./page-model";

describe("Builder appearance", () => {
  it("persists supported effects and keeps editor-only appearance choices separate", () => {
    const { section } = makeItem("Services");
    const values = {
      accent: "cyan",
      brand: "copper",
      "effect-glow-blur": "38px",
      font: "mono",
      spacing: "compact",
      surface: "filled",
      theme: "paper",
    } as const;
    const updated = setSectionAppearance(section, values);
    expect(pageForgeSectionDraftSchema.parse(updated.section).document.theme).toEqual({
      brand: "copper",
      "effect-glow-blur": "38px",
      font: "mono",
      spacing: "compact",
      surface: "filled",
      theme: "paper",
    });
    expect(updated.appearance).toEqual({ accent: "cyan" });
    expect(readAppearance(updated.section, updated.appearance)).toEqual(values);
    expect(spaceFor(values)).toBe("tight");
    expect(spaceFor({ theme: "paper" })).toBe("roomy");
    const reset = setSectionAppearance(updated.section, {});
    expect(reset.section.document.theme).toBeUndefined();
    expect(reset.appearance).toBeUndefined();
    expect(section.document.theme).toBeUndefined();
  });

  it("applies a site preset and respects explicit overrides", () => {
    const scope = previewTheme({ font: "mono", mode: "system", "portfolio-theme": "paper" });
    expect(scope.appearance.font).toBe("mono");
    expect(scope.mode).toBeUndefined();
    expect(scope.appearance["portfolio-theme"]).toBe("paper");
  });

  it("releases local settings when clearing or removing a placement", () => {
    const sheet = initialSheet(false);
    const cell = slots(sheet.layout.rows)[1]?.cell;
    assert.isDefined(cell);
    assert.isDefined(cell.placementId);
    sheet.appearances = { [cell.placementId]: { blur: "strong" } };
    expect(place(sheet, cell).appearances?.[cell.placementId]).toBeUndefined();
    expect(removeCell(sheet, cell.id).appearances?.[cell.placementId]).toBeUndefined();
    expect(sheet.appearances[cell.placementId]).toEqual({ blur: "strong" });
  });
});
