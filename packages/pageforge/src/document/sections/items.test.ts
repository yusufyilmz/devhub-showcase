import { describe, expect, it } from "vitest";

import { id, services } from "../../__mocks__/fixtures";
import { applySectionCommands as edit } from "./commands";

const button = {
  destination: { nodeId: id(3), type: "node" as const },
  id: id(6),
  kind: "studio-button" as const,
  label: "Details",
};
const start = () =>
  edit(services(), [
    {
      fields: {
        footer: { actions: [{ id: id(5), items: [button], kind: "action-group" }] },
        header: { eyebrow: "Here", title: "A" },
      },
      type: "set",
    },
    {
      index: 1,
      node: {
        id: id(7),
        images: [{ alt: "Old", assetId: id(90), id: id(8) }],
        kind: "gallery",
        layout: "grid",
      },
      parentId: null,
      type: "insert",
    },
  ]);
describe("Ordered items and settings", () => {
  it("addresses action groups and media by stable ID", () => {
    const copy = edit(start(), [
      {
        index: 0,
        item: { ...button, id: id(9) },
        ownerId: id(5),
        slot: "items",
        type: "insert-item",
      },
      { id: id(6), index: 0, type: "move-item" },
      { id: id(8), item: { alt: "New", assetId: id(90), id: id(8) }, type: "replace-item" },
      { id: id(8), ids: [id(10)], type: "duplicate-item" },
      { id: id(8), type: "remove-item" },
    ]);
    expect(copy.document.footer?.actions).toMatchObject([
      { items: [{ id: id(6) }, { id: id(9) }] },
    ]);
    expect(copy.document.content[1]).toMatchObject({
      images: [{ alt: "New", assetId: id(90), id: id(10) }],
    });
    expect(() =>
      edit(start(), [{ id: id(6), item: { ...button, id: id(10) }, type: "replace-item" }]),
    ).toThrow();
    expect(() =>
      edit(start(), [
        { index: 1, item: button, ownerId: id(7), slot: "images", type: "insert-item" },
      ]),
    ).toThrow();
  });
  it("supports first actions and partial heading edits without losing siblings", () => {
    const copy = edit(start(), [
      {
        index: 0,
        item: { ...button, id: id(9) },
        ownerId: "header",
        slot: "actions",
        type: "insert-item",
      },
      { fields: { header: { title: "Edited" } }, type: "set" },
      { fields: { background: { gradient: "ocean", surface: "muted" } }, type: "set" },
      { field: "background", key: "gradient", type: "reset" },
    ]);
    expect(copy.document.header).toMatchObject({
      actions: [{ id: id(9) }],
      eyebrow: "Here",
      title: "Edited",
    });
    expect(copy.document.background).toEqual({ surface: "muted" });
  });
});
