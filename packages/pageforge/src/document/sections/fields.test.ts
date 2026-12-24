import { describe, expect, it } from "vitest";

import { id } from "../../__mocks__/fixtures";
import { applySectionCommands as apply } from "./commands";
import { createSection, readSection, serializeSection } from "./documents";

describe("Surface commands", () => {
  it("switches between named and custom gradients without losing sibling layers", () => {
    const source = createSection(id(1));
    source.document.background = { gradient: "ocean", grid: { width: 44 }, surface: "muted" };
    const custom = apply(source, [
      {
        fields: { background: { customGradient: { angle: 90, from: "accent", type: "linear" } } },
        type: "set",
      },
      {
        fields: {
          background: { customGradient: { to: "info", type: "linear" }, grid: { thickness: 2 } },
        },
        type: "set",
      },
    ]);
    expect(readSection(serializeSection(custom)).document.background).toEqual({
      customGradient: { angle: 90, from: "accent", to: "info", type: "linear" },
      grid: { thickness: 2, width: 44 },
      surface: "muted",
    });
    const radial = apply(custom, [
      { fields: { background: { customGradient: { type: "radial" }, grid: "wide" } }, type: "set" },
    ]);
    expect(radial.document.background).toEqual({
      customGradient: { type: "radial" },
      grid: "wide",
      surface: "muted",
    });
    const named = apply(radial, [
      { fields: { background: { gradient: "ocean" } }, type: "set" },
      { field: "background", key: "grid", type: "reset" },
    ]);
    expect(named.document.background).toEqual({ gradient: "ocean", surface: "muted" });
    expect(source.document.background?.gradient).toBe("ocean");
  });

  it("patches the same card presentation and replaces it on a kind change or reset", () => {
    const source = createSection(id(1));
    source.document.content = [
      {
        card: {
          accentGradient: { from: "primary" },
          presentation: { kind: "content", size: "md" },
        },
        id: id(2),
        kind: "card",
        title: "Atlas",
      },
    ];
    const copy = apply(source, [
      {
        changes: {
          card: {
            accentGradient: { to: "accent" },
            presentation: { kind: "content", layout: "split" },
          },
          kind: "card",
        },
        id: id(2),
        type: "update",
      },
    ]);
    expect(readSection(serializeSection(copy)).document.content[0]).toMatchObject({
      card: {
        accentGradient: { from: "primary", to: "accent" },
        presentation: { kind: "content", layout: "split", size: "md" },
      },
    });
    const project = apply(copy, [
      {
        changes: { card: { presentation: { kind: "project" } }, kind: "card" },
        id: id(2),
        type: "update",
      },
    ]);
    expect(project.document.content[0]).toMatchObject({
      card: { presentation: { kind: "project" } },
    });
    const reset = apply(project, [
      { field: "card", id: id(2), key: "presentation", type: "reset-node" },
    ]);
    expect(reset.document.content[0]).not.toHaveProperty("card.presentation");
  });
});
