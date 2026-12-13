import { describe, expect, it } from "vitest";

import { cn } from "./cn";

describe("density spacing overrides", () => {
  it("merges named spacing with numeric defaults and overrides", () => {
    expect(cn("gap-md p-sm mt-s", "gap-0 p-0 mt-0")).toBe("gap-0 p-0 mt-0");
    expect(cn("gap-2 px-4 mb-2", "gap-s px-xs mb-md")).toBe("gap-s px-xs mb-md");
  });

  it("preserves unrelated axes, responsive variants and typography", () => {
    expect(cn("p-lg sm:p-md gap-xs text-sm", "px-s sm:p-0 gap-md")).toBe(
      "p-lg text-sm px-s sm:p-0 gap-md",
    );
    expect(cn("px-s py-sm", "p-0")).toBe("p-0");
  });
});
