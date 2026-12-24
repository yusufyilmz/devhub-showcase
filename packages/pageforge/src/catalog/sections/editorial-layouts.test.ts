import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { applySectionCommands } from "../../document/sections/commands";
import { readSection, serializeSection } from "../../document/sections/documents";
import { sectionReferences } from "../../document/sections/identity";
import { editorialLayouts } from "./editorial-layouts";

const image = { bytes: 42, id: id(1), label: "Selected work", status: "approved" } as const;
const revoked = { ...image, id: id(2), status: "revoked" } as const;
const layouts = editorialLayouts([revoked, image]);
function find(label: string) {
  const section = layouts.find((entry) => entry.kind === label)?.draft;
  if (!section) throw new Error(`Missing ${label}`);
  return section;
}

describe("Editable editorial layouts", () => {
  it("allocates separate identities and keeps every layout usable without approved media", () => {
    const ids = new Set<string>();
    expect(new Set(layouts.map(({ draft }) => draft.document.preset?.key)).size).toBe(10);
    for (const { draft } of [...layouts, ...editorialLayouts([revoked])]) {
      expect(readSection(serializeSection(draft))).toEqual(draft);
      const refs = sectionReferences(draft);
      for (const value of refs.id) {
        expect(ids.has(value)).toBe(false);
        ids.add(value);
      }
      expect(refs.assetId.every((asset) => asset === image.id)).toBe(true);
      expect(refs.collectionId).toEqual([]);
    }
    for (const { draft } of editorialLayouts([])) {
      expect(sectionReferences(draft).assetId).toEqual([]);
      expect(draft.document.content.length).toBeGreaterThan(0);
    }
  });

  it("keeps all six artwork labels and materials when only one image is available", () => {
    const group = find("Collection showcase").document.content[0];
    if (group?.kind !== "group") throw new Error("Missing artwork");
    expect(group.children).toHaveLength(6);
    expect(group.children[0]).toMatchObject({
      description: "Wool, steel",
      media: { alt: image.label, assetId: image.id },
      title: "Ember chair",
    });
    expect(group.children[5]).toMatchObject({ description: "Stoneware", title: "Studio cup" });
    expect(sectionReferences(group).assetId).toEqual([image.id]);
  });

  it("changes the direction of semantic facts without changing their order or labels", () => {
    for (const layout of ["row", "stack"]) {
      const facts = find(`Project facts ${layout}`).document.content[0];
      if (facts?.kind !== "group") throw new Error("Missing project facts");
      expect(facts.layout).toBe(layout);
      expect(facts.children).toMatchObject(
        ["Role", "Scope", "Deliverable"].map((title) => ({
          children: [{ title }],
          collection: "facts",
        })),
      );
    }
  });

  it("lets a publisher move a whole story with its image and replaceable destination", () => {
    const issue = find("Issue index");
    const group = issue.document.content[0];
    if (group?.kind !== "group" || !group.children[0]) throw new Error("Missing article");
    const article = group.children[0];
    const updated = applySectionCommands(issue, [
      { id: article.id, index: 2, parentId: group.id, type: "move" },
    ]);
    const saved = readSection(serializeSection(updated)).document.content[0];
    if (saved?.kind !== "group") throw new Error("Lost issue");
    expect(saved.children[2]).toEqual(article);
    expect(article).toMatchObject({
      actions: [{ destination: { url: "https://example.com/fieldnotes/a-room-by-the-sea" } }],
      media: { assetId: image.id },
    });
  });
});
