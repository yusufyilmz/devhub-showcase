import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { exactCasePath } from "./real-case.ts";

describe("exact case paths", () => {
  it("returns the name as it is stored on disk", () => {
    const root = realpathSync(mkdtempSync(join(tmpdir(), "conventions-case-")));
    mkdirSync(join(root, "src/lib"), { recursive: true });
    writeFileSync(join(root, "src/lib/Widget.test.ts"), "export {};\n");
    expect(exactCasePath(root, "src/lib/Widget.test.ts")).toBe("src/lib/Widget.test.ts");
    expect(exactCasePath(root, "src/lib/widget.test.ts")).toBe("src/lib/Widget.test.ts");
  });

  it("returns undefined for a missing file", () => {
    const root = realpathSync(mkdtempSync(join(tmpdir(), "conventions-case-")));
    expect(exactCasePath(root, "src/missing.ts")).toBeUndefined();
  });
});
