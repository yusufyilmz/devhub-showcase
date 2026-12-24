import { assert, describe, expect, it } from "vitest";

import { readPage, serializePage } from "@internal/pageforge/pages";
import {
  createHistory,
  recordChange,
  redo,
  splitLayoutCell,
  undo,
} from "@internal/pageforge/sections";

import { allocate, editHeading, examples, place, slots } from "./fixtures";
import {
  addGroup,
  applySectionSheet,
  changeLayout,
  createPage,
  insert,
  insertBeside,
  library,
  locate,
  makeGroup,
  makeItem,
  move,
  revise,
  sectionSheet,
  toPageDraft,
  updateGroup,
} from "./page-model";

describe("Page Builder study", () => {
  it("round trips a study through the shared reader with the same placement and section IDs", () => {
    const page = createPage("Home", "portfolio");
    const hero = page.groups[0]?.slots[0].items[0];
    assert.isDefined(hero);
    const faq = makeItem("FAQ");
    const edited = revise(insertBeside(page, hero.id, "left", faq), faq.id, {
      hidden: true,
      padding: "roomy",
    });
    const saved = readPage(serializePage(toPageDraft(edited)));
    expect(saved.document).toMatchObject({
      pageType: page.pageType,
      theme: page.theme,
      title: "Home",
    });
    if (saved.document.schemaVersion !== 2) throw new Error("Missing grouped draft");
    expect(saved.document.groups[0]?.slots[0]?.placements[0]).toMatchObject({
      id: faq.id,
      presentation: { padding: "roomy" },
      sectionId: faq.section.id,
      visible: false,
    });
    expect(saved.document.groups[1]).toMatchObject({
      leftPercent: 35,
      pinSlotId: page.groups[1]?.pin,
    });
    expect(saved.sections).toHaveLength(5);
    const split = sectionSheet(page, hero);
    const local = revise(page, hero.id, { structure: { ...split, primary: hero.id } });
    expect(() => toPageDraft(local)).toThrow(/local/i);
  });
  it("keeps the type independent of the title and template layout", () => {
    const portfolio = createPage("Home", "portfolio");
    expect(portfolio.pageType).toEqual({ key: "portfolio", source: "built-in", version: 1 });
    expect(createPage("Portfolio", "split").pageType).toBeUndefined();
    expect(makeItem("Rich Text").section.document.sectionType).toEqual({
      key: "rich-text",
      source: "built-in",
      version: 1,
    });
  });
  it("adds a neighbor without replacing content or introducing a third column", () => {
    const page = createPage("Portfolio", "portfolio");
    const hero = page.groups[0]?.slots[0].items[0];
    assert.isDefined(hero);
    const added = makeItem("Gallery");
    const split = insertBeside(page, hero.id, "left", added);
    expect(split.groups[0]?.slots.map((s) => s.items)).toEqual([[added], [hero]]);
    expect(insertBeside(split, hero.id, "right", makeItem("FAQ"))).toBe(split);
    const faq = makeItem("FAQ");
    const stacked = insertBeside(split, hero.id, "above", faq);
    expect(stacked.groups[0]?.slots[1]?.items).toEqual([faq, hero]);
    expect(insertBeside(page, hero.id, "below", added).groups[1]?.slots[0].items).toEqual([added]);
    expect(page.groups).toHaveLength(3);
    expect(insertBeside(page, "removed", "left", added)).toBe(page);
  });
  it("can insert the heading and reading column templates with independent content", () => {
    expect(library).toContain("Heading");
    expect(library).toContain("Rich Text");
    const heading = makeItem("Heading");
    const text = makeItem("Rich Text");
    const copy = makeItem("Rich Text");
    expect(heading.section.document.header?.title).toBe("Selected work, 2024–2026");
    expect(heading.section.document.content).toHaveLength(0);
    const first = text.section.document.content[0];
    assert.isDefined(first);
    expect(first).toMatchObject({ heading: "Watch the workarounds", kind: "text" });
    expect(copy.section.document.content[0]?.id).not.toBe(first.id);
  });

  it("can build the About example from an empty page in reading order", () => {
    const blank = createPage("About", "blank");
    expect(blank.groups).toHaveLength(0);
    const hero = makeItem("Hero");
    const split = makeGroup("split");
    assert.isDefined(split.slots[1]);
    let page = addGroup(insert(blank, hero), split);
    page = insert(page, makeItem("Profile"), split.slots[0].id);
    page = insert(page, makeItem("Work"), split.slots[1].id);
    page = insert(page, makeItem("Contact"));
    expect(page.groups.map((g) => g.slots.map((s) => s.items.map((i) => i.kind)))).toEqual([
      [["Hero"]],
      [["Profile"], ["Work"]],
      [["Contact"]],
    ]);
    expect(locate(page, hero.id).item).toBe(hero);
    expect(page.groups[1]?.pin).toBe(split.slots[0].id);
  });

  it("moves by placement ID, rejects stale slots and preserves hidden items during collapse", () => {
    const page = createPage("About", "portfolio");
    const split = page.groups[1];
    assert.isDefined(split);
    const [left, right] = split.slots;
    assert.isDefined(right);
    assert.isDefined(right.items[0]);
    const profile = left.items[0];
    assert.isDefined(profile);
    const hidden = revise(page, profile.id, { hidden: true });
    const moved = move(hidden, profile.id, right.id, right.items[0].id);
    assert.isDefined(moved.groups[1]);
    expect(moved.groups[1].slots[0].items).toHaveLength(0);
    expect(moved.groups[1].slots[1]?.items[0]).toMatchObject({ ...profile, hidden: true });
    expect(move(moved, profile.id, "stale")).toBe(moved);
    expect(move(moved, profile.id, right.id, "stale")).toBe(moved);
    const flat = changeLayout(moved.groups[1], "single");
    expect(flat.pin).toBeUndefined();
    expect(flat.slots[0].items.map((i) => i.kind)).toEqual(["Profile", "Work"]);
    expect(flat.slots[0].items[0]?.hidden).toBe(true);
    expect(profile.hidden).toBeFalsy();
  });

  it("keeps a section's split inside its placement and its edits independent of the page", () => {
    const page = createPage("About", "portfolio");
    const profile = page.groups[1]?.slots[0].items[0];
    assert.isDefined(profile);
    const sheet = sectionSheet(page, profile);
    const row = sheet.layout.rows[0];
    assert.isDefined(row);
    const layout = splitLayoutCell(sheet.layout, row.id, "columns", [allocate(), allocate()]);
    const right = slots(layout.rows)[1];
    assert.isDefined(right);
    const next = place({ ...sheet, layout }, right.cell, examples.Gallery);
    next.sections[profile.id] = editHeading(profile.section, "My studio", "Art direction");
    next.appearances = { [profile.id]: { surface: "translucent" } };
    next.photos = { [allocate()]: { x: 25, y: 60, zoom: 115 } };
    const edited = applySectionSheet(page, profile.id, next);
    const saved = locate(edited, profile.id).item;
    assert.isDefined(saved);
    expect(saved.section.document.header?.title).toBe("My studio");
    expect(saved.appearance).toEqual({ surface: "translucent" });
    expect(edited.groups[1]?.slots[1]).toBe(page.groups[1]?.slots[1]);
    expect(edited.groups[1]?.slots[0].items).toHaveLength(1);
    expect(sectionSheet(edited, saved)).toEqual(next);
    expect(edited.photos).toBe(next.photos);
    expect(page.photos).toBeUndefined();
    expect(profile.section.document.header?.title).toBe("Mira Sato");
    const copy = makeItem(saved.kind, saved);
    const originalIds = Object.values(next.sections).map((s) => s.id);
    for (const draft of Object.values(sectionSheet(edited, copy).sections)) {
      expect(originalIds).not.toContain(draft.id);
    }
    expect(applySectionSheet(page, "missing", next)).toBe(page);
  });

  it("replaces a section without losing its position or showing the old template", () => {
    const page = createPage("About", "portfolio");
    const hero = page.groups[0]?.slots[0].items[0];
    assert.isDefined(hero);
    const sheet = sectionSheet(page, hero);
    const row = sheet.layout.rows[0];
    assert.isDefined(row);
    const replacement = place(sheet, row, examples.Services);
    const edited = applySectionSheet(page, hero.id, replacement);
    expect(locate(edited, hero.id).item?.kind).toBe("Services");
    expect(locate(edited, hero.id).item?.section.document.name).toBe("Event options");
    expect(locate(page, hero.id).item).toBe(hero);
  });

  it("copies nested content with fresh IDs, and shares page and section undo", () => {
    const page = createPage("Services", "blank");
    const item = makeItem("Services");
    const copy = makeItem(item.kind, item);
    expect(copy.id).not.toBe(item.id);
    expect(copy.section.id).not.toBe(item.section.id);
    assert.isDefined(copy.section.document.content[0]);
    assert.isDefined(item.section.document.content[0]);
    expect(copy.section.document.content[0].id).not.toBe(item.section.document.content[0].id);
    const filled = insert(page, item);
    assert.isDefined(filled.groups[0]);
    const resized = updateGroup(filled, filled.groups[0].id, { gap: "tight" });
    const edited = revise(resized, item.id, { padding: "roomy" });
    const history = recordChange(recordChange(createHistory(filled), resized), edited);
    expect(undo(history).present).toBe(resized);
    expect(undo(undo(history)).present).toBe(filled);
    expect(redo(undo(history)).present).toBe(edited);
  });
});
