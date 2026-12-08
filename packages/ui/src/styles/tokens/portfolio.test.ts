import { execFileSync } from "node:child_process";
import { dirname, resolve } from "node:path";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

describe("Published portfolio CSS tokens", () => {
  it("uses the current shared palette and accent definitions", () => {
    const script = resolve(
      dirname(fileURLToPath(import.meta.url)),
      "../../../scripts/generate-portfolio-tokens.mjs",
    );
    expect(() => execFileSync(process.execPath, [script, "--check"])).not.toThrow();
  });
});
