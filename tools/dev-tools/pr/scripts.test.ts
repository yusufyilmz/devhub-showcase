import { describe, expect, it } from "vitest";

import { selectScripts } from "./scripts.ts";

const scripts = {
  "check:secrets": "scan",
  test: "vitest run",
  "test:affected": "vitest run --changed",
};

describe("script selection", () => {
  it("uses the affected version only when there is a base", () => {
    const names = ["check:secrets", "test"];
    expect(selectScripts(names, scripts, "abc")).toEqual(["check:secrets", "test:affected"]);
    expect(selectScripts(names, scripts)).toEqual(names);
  });

  it("accepts the affected version by name and keeps the given order", () => {
    const names = ["test:affected", "check:secrets"];
    expect(selectScripts(names, scripts, "abc")).toEqual(names);
  });

  it("names every script that package.json does not have", () => {
    expect(() => selectScripts(["test", "tset", "lnt"], scripts)).toThrow("tset, lnt");
  });
});
