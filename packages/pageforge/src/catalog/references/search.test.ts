import { describe, expect, it } from "vitest";

import { recipeSceneKeys } from "../../document/recipes/scenes";
import { designReferences } from "./design-references";
import { findDesignReferences } from "./search";

describe("findDesignReferences", () => {
  it("returns between three and five references for an English brief", () => {
    const results = findDesignReferences(
      "Fictional yoga studio in Porto. Monthly pass and a booking button.",
    );
    expect(results.length).toBeGreaterThanOrEqual(3);
    expect(results.length).toBeLessThanOrEqual(5);
    expect(results.map(({ scene }) => scene)).toContain("pricing");
    expect(results.map(({ scene }) => scene)).toContain("action");
  });

  it("matches Turkish tags for a Turkish brief", () => {
    const results = findDesignReferences("Fotoğrafçı stüdyosu için fiyat paketi ve randevu");
    const scenes = results.map(({ scene }) => scene);
    expect(scenes).toContain("pricing");
    expect(scenes).toContain("action");
    expect(results.length).toBeLessThanOrEqual(5);
  });

  it("still returns three references when the brief matches nothing", () => {
    const results = findDesignReferences("zzz");
    expect(results).toHaveLength(3);
  });

  it("never repeats a reference", () => {
    const results = findDesignReferences("studio portfolio about process pricing booking");
    expect(new Set(results.map(({ id }) => id)).size).toBe(results.length);
  });

  it("returns the references in a stable order for the same brief", () => {
    const brief = "A bakery with a quiet story and a menu of prices";
    expect(findDesignReferences(brief)).toEqual(findDesignReferences(brief));
  });

  it("has one reference for every recipe scene", () => {
    expect(designReferences.map(({ scene }) => scene).sort()).toEqual([...recipeSceneKeys].sort());
  });

  it("gives every catalog reference the four tag fields", () => {
    for (const reference of designReferences) {
      expect(reference.idea.length).toBeGreaterThan(10);
      expect(reference.mood.length).toBeGreaterThan(0);
      expect(reference.subject.length).toBeGreaterThan(0);
      expect(reference.goodUses.length).toBeGreaterThan(0);
    }
  });
});
