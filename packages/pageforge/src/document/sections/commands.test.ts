import { describe, expect, it } from "vitest";

import { id, services, text } from "../../__mocks__/fixtures";
import { applySectionCommands as apply } from "./commands";
import { readSection, serializeSection } from "./documents";

describe("Section editing", () => {
  it("keeps local card typography and theme scoped, editable and reversible", () => {
    const source = services();
    const styled = apply(source, [
      {
        changes: {
          card: { theme: { font: "serif", mode: "dark" }, type: "glass" },
          kind: "service",
        },
        id: id(3),
        type: "update",
      },
      {
        changes: { card: { fontStyle: "italic", theme: { brand: "copper" } }, kind: "service" },
        id: id(3),
        type: "update",
      },
    ]);
    expect(readSection(serializeSection(styled))).toEqual(styled);
    const group = styled.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing services");
    expect(group.children[0]).toMatchObject({
      card: {
        fontStyle: "italic",
        theme: { brand: "copper", font: "serif", mode: "dark" },
        type: "glass",
      },
    });
    expect(group.children[1]).not.toHaveProperty("card");
    expect(styled.document).not.toHaveProperty("theme");
    expect(
      apply(styled, [{ field: "card", id: id(3), key: "theme", type: "reset-node" }]).document
        .content[0],
    ).toMatchObject({
      children: [{ card: { fontStyle: "italic", type: "glass" } }, { id: id(4) }],
    });
    expect(apply(styled, [{ field: "card", id: id(3), type: "reset-node" }])).toEqual(source);
  });
  it("does not allow reuse of a removed ID within a batch", () => {
    expect(() =>
      apply(services(), [
        { id: id(4), type: "remove" },
        { id: id(3), ids: [id(4)], type: "duplicate" },
      ]),
    ).toThrow();
    expect(() =>
      apply(services(), [
        { index: 0, node: text(8), parentId: null, type: "insert" },
        { id: id(8), type: "remove" },
        { id: id(3), ids: [id(8)], type: "duplicate" },
      ]),
    ).toThrow();
  });
  it("uses explicit resets for optional service properties so replay agrees with JSON", () => {
    const source = apply(services(), [
      {
        changes: { item: { url: "https://example.org/" }, kind: "service" },
        id: id(3),
        type: "update",
      },
    ]);
    expect(() =>
      apply(source, [
        { changes: { item: { url: undefined }, kind: "service" }, id: id(3), type: "update" },
      ]),
    ).toThrow();
    const result = apply(source, [{ field: "item", id: id(3), key: "url", type: "reset-node" }]);
    expect(result).toEqual(services());
  });
  it("keeps copy, link, and style fields when editing a service or resetting a single option", () => {
    const result = apply(services(), [
      {
        changes: {
          card: { accent: "left", motion: "pulse", type: "glass" },
          item: { body: "Private", title: "Room", url: "https://example.org/" },
          kind: "service",
        },
        id: id(3),
        type: "update",
      },
      {
        changes: { card: { accent: "right" }, item: { title: "Dining room" }, kind: "service" },
        id: id(3),
        type: "update",
      },
      { field: "card", id: id(3), key: "motion", type: "reset-node" },
      { id: id(2), settings: { alignment: "center", gap: 32, layout: "row" }, type: "layout" },
      { field: "gap", id: id(2), type: "reset-node" },
    ]);
    const group = result.document.content[0];
    if (group?.kind !== "group") throw new Error("Missing group");
    expect(group).not.toHaveProperty("gap");
    expect(group).toMatchObject({ alignment: "center", layout: "row" });
    expect(group.children[0]).toMatchObject({
      card: { accent: "right", type: "glass" },
      item: { body: "Private", title: "Dining room", url: "https://example.org/" },
    });
    expect(group.children[0]).not.toHaveProperty("card.motion");
  });
  it("leaves history untouched when an intent returns to its starting state", () => {
    const original = services();
    expect(apply(original, [{ id: id(2), settings: { layout: "grid" }, type: "layout" }])).toBe(
      original,
    );
  });
  it("edits a legacy service and changes layout without changing identities", () => {
    const initial = services();
    const result = apply(initial, [
      {
        id: id(2),
        settings: { alignment: "center", gap: 24, layout: "stack", smallScreens: "keep" },
        type: "layout",
      },
      {
        changes: { item: { body: "Menus", title: "Catering" }, kind: "service" },
        id: id(4),
        type: "update",
      },
      { id: id(3), ids: [id(5)], type: "duplicate" },
    ]);
    expect(result.document.content[0]).toMatchObject({
      alignment: "center",
      children: [
        { id: id(3) },
        { id: id(5), item: { title: "Private dining" } },
        { id: id(4), item: { body: "Menus" } },
      ],
      gap: 24,
      layout: "stack",
      smallScreens: "keep",
    });
    expect(readSection(serializeSection(result))).toEqual(result);
    expect(initial).toEqual(services());
  });
  it("inserts then groups in source order, moves across parents, and ungroups", () => {
    const result = apply(services(), [
      { index: 1, node: text(5), parentId: id(2), type: "insert" },
      { id: id(6), ids: [id(5), id(3)], settings: { layout: "row" }, type: "group" },
      { id: id(6), index: 0, parentId: null, type: "move" },
      { id: id(6), type: "ungroup" },
      { id: id(3), index: 1, parentId: id(2), type: "move" },
      { id: id(5), type: "remove" },
    ]);
    expect(result).toMatchObject({
      document: { content: [{ children: [{ id: id(4) }, { id: id(3) }], id: id(2) }] },
    });
  });
  it("rejects a malformed batch, bad destinations, cycles and depth overflow atomically", () => {
    const initial = services();
    for (const bad of [
      { id: id(2), index: 0, parentId: id(2), type: "move" },
      { id: id(3), index: 0, parentId: id(4), type: "move" },
      { id: id(3), index: 9, parentId: null, type: "move" },
      { changes: { body: "no", kind: "text" }, id: id(3), type: "update" },
      { id: id(3), settings: { layout: "row" }, type: "layout" },
      { index: 0, node: text(3), parentId: null, type: "insert" },
      { index: 0, node: { id: id(9), kind: "section" }, parentId: null, type: "insert" },
      {
        index: 0,
        node: {
          children: [{ children: [], id: id(10), kind: "group", layout: "row" }],
          id: id(9),
          kind: "group",
          layout: "row",
        },
        parentId: id(2),
        type: "insert",
      },
      { id: id(10), ids: [id(3), id(3)], settings: { layout: "split" }, type: "group" },
      { id: id(2), ids: [id(3), id(9), id(10)], type: "duplicate" },
      { id: id(2), ids: [id(5)], type: "duplicate" },
      { id: id(42), type: "remove" },
      { type: "deleteAll" },
    ]) {
      expect(() =>
        apply(initial, [{ fields: { name: "Edit" }, type: "set" }, bad] as never),
      ).toThrow();
      expect(initial).toEqual(services());
    }
  });
  it("applies overrides, clears individual keys and restores disabled slots losslessly", () => {
    const cover = { alt: "Table", assetId: id(9), crop: "fit" as const, enabled: true };
    const result = apply(services(), [
      {
        fields: {
          background: { effect: "mesh" },
          cover,
          footer: { supportingText: "Hi" },
          header: { title: "A" },
          name: "Events",
          theme: { brand: "sand", mode: "dark" },
        },
        type: "set",
      },
      { enabled: false, slot: "header", type: "visibility" },
      { enabled: false, slot: "cover", type: "visibility" },
      { enabled: false, slot: "footer", type: "visibility" },
      { enabled: true, slot: "header", type: "visibility" },
      { field: "theme", key: "mode", type: "reset" },
      { changes: { enabled: false, kind: "service" }, id: id(3), type: "update" },
    ]);
    expect(result.document).toMatchObject({
      background: { effect: "mesh" },
      cover: { ...cover, enabled: false },
      footer: { enabled: false, supportingText: "Hi" },
      header: { enabled: true, title: "A" },
      theme: { brand: "sand" },
    });
    expect(result.document.theme).not.toHaveProperty("mode");
    expect(apply(result, [{ field: "theme", type: "reset" }]).document).not.toHaveProperty("theme");
    expect(result.document.content[0]).toMatchObject({
      children: [{ enabled: false }, { id: id(4) }],
    });
  });
});
