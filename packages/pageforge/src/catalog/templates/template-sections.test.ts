import { describe, expect, it } from "vitest";

import type { PageForgePageDraft } from "@internal/types/page";

import { id, services } from "../../__mocks__/fixtures";
import { insertPageSection } from "../../document/pages/editor";
import { transferDesign } from "../../document/transfer/design";
import { portfolioStarter } from "./portfolio-starters";
import {
  captureDestination,
  insertTemplateSections,
  reviewTemplateSections,
  templateSections,
} from "./template-sections";

function host() {
  const page: PageForgePageDraft = {
    document: { groups: [], schemaVersion: 2, seo: { title: "Work" }, title: "Showroom" },
    sections: [],
  };
  insertPageSection(page, services());
  const row = page.document.groups[0]!;
  row.slots.push({ id: id(90), placements: [] });
  const destination = captureDestination(page, { rowId: row.id, side: "inside", slotId: id(90) });
  return { destination, page, row };
}

const items = templateSections(portfolioStarter);
const find = (name: string) =>
  items.find(({ section: { document } }) =>
    document.kind === "cta" ? document.label === name : document.heading === name,
  )!.section.id;
const selected = [find("Say hello"), find("Contact Alex"), find("Selected work")];

describe("template sections", () => {
  it("uses template order and independent IDs, preserving the host and remapping a cross-page link", () => {
    const { destination, page, row } = host();
    const before = structuredClone(page);
    const insert = () =>
      insertTemplateSections(page, { destination, selected, starter: portfolioStarter }, []);
    const next = insert();
    const [projects, link, contact] = next.sections.slice(1);
    expect(projects?.document).toMatchObject({ heading: "Selected work" });
    expect(contact?.document).toMatchObject({ heading: "Say hello" });
    expect(link?.document).toMatchObject({
      header: { actions: [{ destination: { anchor: `section-${contact?.id}`, type: "anchor" } }] },
      kind: "composition",
    });
    const copy = transferDesign(next, new Map(), () => crypto.randomUUID(), true);
    expect(copy.sections[2]?.document).toMatchObject({
      header: { actions: [{ destination: { anchor: `section-${copy.sections[3]?.id}` } }] },
    });
    const target = next.document.groups[0]!;
    expect(target.slots[0]).toEqual(row.slots[0]);
    expect(target.slots[1]!.placements.map((p) => p.sectionId)).toEqual([
      projects?.id,
      link?.id,
      contact?.id,
    ]);
    expect(next.document.seo).toEqual(before.document.seo);
    expect(page).toEqual(before);
    const second = insert();
    for (const section of next.sections.slice(1)) {
      expect(selected).not.toContain(section.id);
      expect(second.sections.map((s) => s.id)).not.toContain(section.id);
    }
    if (projects?.document.kind === "text") projects.document.heading = "New name";
    expect(find("Selected work")).toBe(selected[2]);
  });

  it("rejects a moved, replaced or deleted destination without a partial insertion", () => {
    for (const edit of ["move", "replace", "delete"]) {
      const { destination, page, row } = host();
      if (edit === "move") row.slots.reverse();
      if (edit === "replace") row.slots[1]!.id = id(91);
      if (edit === "delete") row.slots.pop();
      const before = structuredClone(page);
      expect(() =>
        insertTemplateSections(page, { destination, selected, starter: portfolioStarter }, []),
      ).toThrow();
      expect(page).toEqual(before);
    }
  });

  it("identifies omitted destinations and revoked images before applying", () => {
    const { destination, page } = host();
    const starter = structuredClone(portfolioStarter);
    const hero = starter.pages[0]!.sections[0]!;
    if (hero.document.kind !== "hero") throw new Error("Missing demo hero");
    hero.document.image = { alt: "Portrait", assetId: id(72) };
    const request = { destination, selected: [hero.id, find("Contact Alex")], starter };
    expect(reviewTemplateSections(page, request, [])).toMatchObject({
      links: ["Contact Alex"],
      media: ["Alex Rivera"],
    });
    expect(reviewTemplateSections(page, request, [id(72)]).media).toEqual([]);
    expect(() => insertTemplateSections(page, request, [])).toThrow();
    expect(page.sections).toHaveLength(1);
  });

  it("respects the selected side for the whole batch and keeps legacy presentation", () => {
    const { page, row } = host();
    row.slots.pop();
    const destination = captureDestination(page, { rowId: row.id, side: "left" });
    const next = insertTemplateSections(
      page,
      { destination, selected, starter: portfolioStarter },
      [],
    );
    const slots = next.document.groups[0]!.slots;
    expect(slots[0]?.placements).toHaveLength(3);
    expect(slots[0]?.placements[0]?.presentation.variant).toBe("prose");
    expect(slots[1]).toEqual(row.slots[0]);
  });
});
