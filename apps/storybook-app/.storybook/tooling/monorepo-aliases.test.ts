import { describe, expect, it } from "vitest";

import { getMonorepoAliases } from "./monorepo-aliases";

describe("workspace aliases", () => {
  it("uses the config and live UI package names even when they have different scopes", () => {
    const aliases = getMonorepoAliases().map(({ find }) => find);
    expect(aliases).toContain("@internal/config");
    expect(aliases).toContain("@mydevstudio/ui/foundation.css");
    expect(new Set(aliases).size).toBe(aliases.length);
  });
});
