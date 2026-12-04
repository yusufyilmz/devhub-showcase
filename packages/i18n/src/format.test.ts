import { describe, expect, it } from "vitest";

import { format, formatCurrency, placeholderNames, plural } from "./format";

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
});
