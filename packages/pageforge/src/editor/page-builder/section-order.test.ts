import { describe, expect, it } from "vitest";

import type { PageForgePageDraft } from "@internal/types/page";

import { id, services } from "../../__mocks__/fixtures";
import { insertPageSection, pageEditor } from "../../document/pages/editor";
import { createSection } from "../../document/sections/documents";
import { orderedPlacements, reorderSections } from "./section-order";

function threeSections() {
  const page: PageForgePageDraft = {
    document: { groups: [], schemaVersion: 2, title: "Home" },
    sections: [],
  };
  for (const section of [services(), createSection(id(30)), createSection(id(31))])
    insertPageSection(page, section);
  return page;
}

const order = (page: PageForgePageDraft) =>
  orderedPlacements(page).map(({ placement }) => placement.sectionId);

describe("reorderSections", () => {
  it.each([
    { moved: [id(30), id(1), id(31)], name: "up" },
    { moved: [id(30), id(31), id(1)], name: "to the end" },
    { moved: [id(31), id(1), id(30)], name: "to the start" },
  ])("moves a section $name and keeps one row for each", ({ moved }) => {
    const page = threeSections();
    const edit = reorderSections(page, moved);

    const next = pageEditor.applyGroupEdits(page, [edit!]);

    expect(order(next)).toEqual(moved);
    expect(next.document.groups).toHaveLength(3);
  });

  it("does nothing for the same order", () => {
    const page = threeSections();

    expect(reorderSections(page, order(page))).toBeUndefined();
  });

  it("moves a section out of a shared row", () => {
    const page = threeSections();
    const [first, second] = page.document.groups;
    first!.slots.push(second!.slots[0]!);
    page.document.groups.splice(1, 1);

    const moved = [id(1), id(31), id(30)];
    const next = pageEditor.applyGroupEdits(page, [reorderSections(page, moved)!]);

    expect(order(next)).toEqual(moved);
  });
});
