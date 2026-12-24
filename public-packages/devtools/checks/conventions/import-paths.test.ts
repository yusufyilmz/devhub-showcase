import { mkdirSync, mkdtempSync, realpathSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { createImportChecker } from "./import-paths.ts";

let root: string;

function write(file: string, content = "export const value = 1;\n") {
  const path = join(root, file);
  mkdirSync(join(path, ".."), { recursive: true });
  writeFileSync(path, content);
}

describe("import path checks", () => {
  beforeAll(() => {
    root = realpathSync(mkdtempSync(join(tmpdir(), "conventions-imports-")));
    write(
      "apps/web/tsconfig.json",
      JSON.stringify({ compilerOptions: { baseUrl: ".", paths: { "@/*": ["./src/*"] } } }),
    );
    write("apps/web/src/lib/chat.store.ts");
    write("apps/web/src/lib/thing.ts");
    write("apps/web/src/lib/logo.svg", "<svg />");
    write("apps/web/src/lib/styles.css", "a {}");
    write("apps/web/src/lib/data.json", "{}");
    write("apps/web/src/features/a/nested/deep.ts");
  });

  afterAll(() => {
    root = "";
  });

  it("checks relative imports of dotted module names", () => {
    const check = createImportChecker(root);
    expect(check("apps/web/src/features/a/nested/deep.ts", "../../../lib/chat.store")).toEqual([
      expect.objectContaining({
        replacement: "@/lib/chat.store",
        rule: "deep-relative-import",
      }),
    ]);
  });

  it("reports unresolved relative imports of dotted module names", () => {
    const check = createImportChecker(root);
    expect(check("apps/web/src/lib/thing.ts", "./missing.store")).toEqual([
      expect.objectContaining({ rule: "relative-import" }),
    ]);
  });

  it("skips asset imports", () => {
    const check = createImportChecker(root);
    for (const asset of ["./logo.svg", "./styles.css", "./data.json"]) {
      expect(check("apps/web/src/lib/thing.ts", asset)).toEqual([]);
    }
  });
});
