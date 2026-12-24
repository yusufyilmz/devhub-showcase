import { describe, expect, it } from "vitest";

import { suggestStarters } from "./suggest-starter";

const ids = (text: string, limit?: number) =>
  suggestStarters(text, undefined, limit).map(({ id }) => id);

describe("suggestStarters", () => {
  it("suggests the restaurant design for a description of a restaurant", () => {
    expect(ids("A menu page for our neighbourhood restaurant")[0]).toBe("restaurant-menu");
  });

  it("suggests the portfolio for a designer's description", () => {
    expect(ids("a portfolio of my design work")[0]).toBe("portfolio");
  });

  it("matches Turkish words and common suffixes", () => {
    expect(ids("restoran için menü")[0]).toBe("restaurant-menu");
    expect(ids("emlak ilanları")[0]).toBe("emlakci");
  });

  it("returns nothing for blank or unrelated text", () => {
    expect(ids("   ")).toEqual([]);
    expect(ids("zzzz qqqq")).toEqual([]);
  });

  it("gives the same answer for the same text", () => {
    expect(ids("workshop for a small team")).toEqual(ids("workshop for a small team"));
  });

  it("returns at most three suggestions by default", () => {
    expect(ids("site page work menu photo fitness").length).toBeLessThanOrEqual(3);
    expect(ids("menu photo fitness", 1)).toHaveLength(1);
  });
});
