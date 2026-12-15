import { describe, expect, it } from "vitest";

import { allowedSectionChildren, sectionCapabilities, sectionToolSchema } from "./capabilities";
import { sectionCommandSchema } from "./command-schema";
import { resolveSectionTheme } from "./documents";

describe("Section capabilities", () => {
  it("describes the actual command, field and depth constraints", () => {
    expect(sectionCapabilities.commands).toEqual(
      sectionCommandSchema.options.map((option) => option.shape.type.value),
    );
    expect(sectionCapabilities.fields).toContain("header");
    expect(sectionCapabilities.blocks.find((b) => b.kind === "widget")?.source).toBe("connected");
    expect(sectionCapabilities.blocks.find((b) => b.kind === "faq")?.fields).toContain("items");
    expect(sectionCapabilities.layouts).toEqual(["stack", "row", "grid", "split", "masonry"]);
    expect(allowedSectionChildren(1)).toContain("group");
    expect(allowedSectionChildren(2)).not.toContain("group");
    expect(allowedSectionChildren(2)).toContain("text");
    expect(() => allowedSectionChildren(3)).toThrow();
    expect(allowedSectionChildren(0, false)).not.toContain("widget");
  });
  it("exports a bounded JSON input schema for the commands in scope", () => {
    const schema = sectionToolSchema(["layout", "move"]);
    const raw = JSON.stringify(schema);
    expect(raw).toContain('"move"');
    expect(raw).not.toContain('"duplicate"');
    expect(schema.maxItems).toBe(sectionCapabilities.limits.nodes);
    expect(() => sectionToolSchema([])).toThrow();
    expect(JSON.stringify(sectionToolSchema(sectionCapabilities.commands)).length).toBeLessThan(
      150000,
    );
  });
  it("inherits overrides without changing another scope", () => {
    const site = { brand: "sand" as const, mode: "dark" as const };
    expect(resolveSectionTheme(site, undefined, { brand: "slate" }, { font: "serif" })).toEqual({
      brand: "slate",
      font: "serif",
      mode: "dark",
    });
    expect(site.brand).toBe("sand");
  });
});
