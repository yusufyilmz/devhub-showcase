import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readdirSync,
  realpathSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { fixConventions } from "./fix.ts";

function fixture() {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "conventions-fix-")));
  mkdirSync(join(root, "src/lib"), { recursive: true });
  writeFileSync(join(root, "src/lib/widget.test.ts"), "export {};\n");
  return root;
}

describe("convention fixes", () => {
  it("renames a file whose name differs only in case", () => {
    const root = fixture();
    const count = fixConventions(
      root,
      [
        {
          file: "src/lib/widget.test.ts",
          message: "Match the source basename: Widget",
          rule: "companion-basename",
          severity: "error",
          suggestion: "Widget.test.ts",
        },
      ],
      [],
      false,
    );
    expect(count).toBe(1);
    expect(readdirSync(join(root, "src/lib"))).toEqual(["Widget.test.ts"]);
  });

  it("does not rename during a dry run", () => {
    const root = fixture();
    fixConventions(
      root,
      [
        {
          file: "src/lib/widget.test.ts",
          message: "Match the source basename: Widget",
          rule: "companion-basename",
          severity: "error",
          suggestion: "Widget.test.ts",
        },
      ],
      [],
      true,
    );
    expect(existsSync(join(root, "src/lib/widget.test.ts"))).toBe(true);
  });
});
