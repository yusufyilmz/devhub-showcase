import { describe, expect, it } from "vitest";

import { createSection } from "../../document/sections";
import { applyHeading, canUndo, collectOptions } from "./ask-ai";

const option = (heading: string) => ({
  heading,
  missingFacts: [],
  summary: "Shorter heading",
  ticket: `ticket-${heading}`,
});

describe("applyHeading", () => {
  it("changes only the heading and keeps other local edits", () => {
    const section = createSection("10000000-0000-4000-8000-000000000011");
    section.document.header = { title: "Dining" };
    section.document.footer = { supportingText: "An unsaved note" };

    const next = applyHeading(section, "Our table");

    expect(next.id).toBe(section.id);
    expect(next.document.header?.title).toBe("Our table");
    expect(next.document.footer).toEqual({ supportingText: "An unsaved note" });
    expect(section.document.header?.title).toBe("Dining");
  });
});

describe("collectOptions", () => {
  it("keeps every successful version in the order it arrived", () => {
    expect(collectOptions([option("A"), option("B"), option("C")])).toEqual({
      options: [option("A"), option("B"), option("C")],
    });
  });

  it("reports a stale draft and drops every version when any request says changed", () => {
    expect(collectOptions([option("A"), { error: "changed" }])).toEqual({
      error: "changed",
      options: [],
    });
  });

  it("reports unavailable only when no version could be prepared", () => {
    expect(collectOptions([{ error: "unavailable" }, { error: "unavailable" }])).toEqual({
      error: "unavailable",
      options: [],
    });
    expect(collectOptions([option("A"), { error: "unavailable" }])).toEqual({
      options: [option("A")],
    });
  });
});

describe("canUndo", () => {
  const section = createSection("10000000-0000-4000-8000-000000000012");
  section.document.header = { title: "Our table" };
  const undo = {
    before: { ...section, document: { ...section.document, header: { title: "Dining" } } },
    heading: "Our table",
    sectionId: section.id,
  };

  it("allows undo while the applied heading is still in place", () => {
    expect(canUndo(undo, section)).toBe(true);
  });

  it("refuses undo after the owner edits the heading again", () => {
    const edited = structuredClone(section);
    edited.document.header = { title: "Our table, edited" };
    expect(canUndo(undo, edited)).toBe(false);
  });

  it("refuses undo for another section", () => {
    const other = createSection("10000000-0000-4000-8000-000000000013");
    other.document.header = { title: "Our table" };
    expect(canUndo(undo, other)).toBe(false);
    expect(canUndo(undefined, section)).toBe(false);
  });
});
