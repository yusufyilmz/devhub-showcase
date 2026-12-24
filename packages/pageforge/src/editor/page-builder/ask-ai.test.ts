import { describe, expect, it } from "vitest";

import { createSection } from "../../document/sections";
import { applyHeading, canUndo, collectOptions, undoText } from "./ask-ai";

const option = (heading: string) => ({
  body: "",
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

    const next = applyHeading(section, "Our table", "title");

    expect(next.id).toBe(section.id);
    expect(next.document.header?.title).toBe("Our table");
    expect(next.document.footer).toEqual({ supportingText: "An unsaved note" });
    expect(section.document.header?.title).toBe("Dining");
  });
});

describe("block text", () => {
  const blockId = "10000000-0000-4000-8000-000000000012";
  const field = { blockId, name: "body" } as const;
  function withText(body: string) {
    const section = createSection("10000000-0000-4000-8000-000000000011");
    section.document.header = { title: "Dining" };
    section.document.content = [{ body, heading: "News", id: blockId, kind: "text" }];
    return section;
  }

  it("changes only that text, and Undo keeps later edits elsewhere", () => {
    const before = withText("Old");
    const next = applyHeading(before, "New", field);
    expect(next.document.content).toEqual(withText("New").document.content);
    expect(next.document.header).toEqual(before.document.header);

    const undo = { before, sectionId: before.id, value: "New" };
    next.document.header = { title: "Supper" };
    expect(canUndo(undo, next, field)).toBe(true);
    const restored = undoText(undo, next, field);
    expect(restored.document.content).toEqual(before.document.content);
    expect(restored.document.header).toEqual({ title: "Supper" });
  });

  it("refuses Undo after the owner edits that text", () => {
    const undo = { before: withText("Old"), sectionId: withText("Old").id, value: "New" };
    expect(canUndo(undo, withText("My own words"), field)).toBe(false);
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
    sectionId: section.id,
    value: "Our table",
  };

  it("allows undo while the applied heading is still in place", () => {
    expect(canUndo(undo, section, "title")).toBe(true);
  });

  it("refuses undo after the owner edits the heading again", () => {
    const edited = structuredClone(section);
    edited.document.header = { title: "Our table, edited" };
    expect(canUndo(undo, edited, "title")).toBe(false);
  });

  it("refuses undo for another section", () => {
    const other = createSection("10000000-0000-4000-8000-000000000013");
    other.document.header = { title: "Our table" };
    expect(canUndo(undo, other, "title")).toBe(false);
    expect(canUndo(undefined, section, "title")).toBe(false);
  });
});

describe("intro", () => {
  const section = createSection("10000000-0000-4000-8000-000000000014");
  section.document.header = { description: "Open daily", title: "Dining" };
  const next = applyHeading(section, "Open late", "description");
  const undo = { before: section, sectionId: section.id, value: "Open late" };

  it("changes only the description", () => {
    expect(next.document.header).toEqual({ description: "Open late", title: "Dining" });
    expect(section.document.header?.description).toBe("Open daily");
    expect(canUndo(undo, next, "description")).toBe(true);
  });

  it("refuses undo after the owner edits the intro", () => {
    const edited = structuredClone(next);
    edited.document.header = { ...edited.document.header, description: "Open late, edited" };
    expect(canUndo(undo, edited, "description")).toBe(false);
  });
});
