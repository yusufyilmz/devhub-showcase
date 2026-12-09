import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

import { describe, expect, it } from "vitest";

describe("DemoSeed", () => {
  it.skip("runs guarded demo provisioning tests without external services", () => {
    const output = execFileSync(
      process.execPath,
      [
        "--test",
        "--test-reporter=tap",
        fileURLToPath(new URL("./seed-demo.test.mjs", import.meta.url)),
      ],
      {
        encoding: "utf8",
      },
    );
    expect(output).toContain("# fail 0");
  });
});
