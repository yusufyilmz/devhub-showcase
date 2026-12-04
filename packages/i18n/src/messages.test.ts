import { describe, expect, it } from "vitest";

import { format, placeholderNames } from "./index";
import { en } from "./messages/en";
import { tr } from "./messages/tr";

/** Flattens nested catalog objects and arrays into dotted paths to their string leaves. */
function leaves(tree: unknown, prefix = ""): Map<string, string> {
  const entries = new Map<string, string>();
  if (typeof tree === "string") {
    entries.set(prefix, tree);
    return entries;
  }
  if (typeof tree !== "object" || tree === null) return entries;
  for (const [key, value] of Object.entries(tree)) {
    const path = prefix ? `${prefix}.${key}` : key;
    for (const [child, text] of leaves(value, path)) entries.set(child, text);
  }
  return entries;
}

describe("message catalogs", () => {
  const english = leaves(en);
  const turkish = leaves(tr);

  it("has the same message keys in English and Turkish", () => {
    expect([...turkish.keys()].sort()).toEqual([...english.keys()].sort());
  });

  it("keeps the same placeholders in every translation", () => {
    for (const [key, text] of english) {
      expect(placeholderNames(turkish.get(key) ?? ""), key).toEqual(placeholderNames(text));
    }
  });

  it("formats translated messages without leaving placeholders", () => {
    for (const [key, text] of turkish) {
      const values = Object.fromEntries(placeholderNames(text).map((name) => [name, "x"]));
      expect(format(text, values), key).not.toMatch(/\{\w+\}/);
    }
  });
});
