import { describe, expect, it } from "vitest";

import {
  format,
  formatCurrency,
  formatDate,
  formatNumber,
  placeholderNames,
  plural,
} from "./format";

describe("format", () => {
  it("replaces named placeholders and keeps unknown ones visible", () => {
    expect(format("Hello {name}", { name: "Ada" })).toBe("Hello Ada");
    expect(format("Hi {name}, {count} new", { count: 2, name: "Ada" })).toBe("Hi Ada, 2 new");
    expect(format("Missing {value}", {})).toBe("Missing {value}");
  });

  it("lists placeholder names once, sorted", () => {
    expect(placeholderNames("{b} and {a} and {a}")).toEqual(["a", "b"]);
    expect(placeholderNames("plain")).toEqual([]);
  });

  it("chooses plural forms per locale", () => {
    const forms = { one: "{count} project", other: "{count} projects" };
    expect(plural("en", 1, forms)).toBe("1 project");
    expect(plural("en", 3, forms)).toBe("3 projects");
    // Turkish needs no separate singular noun: a catalog can supply only `other`.
    expect(plural("tr", 1, { other: "{count} proje" })).toBe("1 proje");
    expect(plural("tr", 3, { other: "{count} proje" })).toBe("3 proje");
  });

  it("formats currency with locale conventions", () => {
    expect(formatCurrency("en", 1234.5, "USD")).toBe("$1,234.50");
    expect(formatCurrency("tr", 1234.5, "TRY")).toContain("1.234,50");
  });

  it("formats dates and numbers with the selected interface locale", () => {
    expect(formatNumber("en", 1234.5)).toBe("1,234.5");
    expect(formatNumber("tr", 1234.5)).toBe("1.234,5");
    const date = new Date("2026-12-04T12:00:00Z");
    const options = { day: "numeric", month: "long", timeZone: "UTC", year: "numeric" } as const;
    expect(formatDate("en", date, options)).toBe("December 4, 2026");
    expect(formatDate("tr", date, options)).toBe("4 Aralık 2026");
  });
});
