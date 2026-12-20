import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../skills/fixture.ts";
import { syncUiModels } from "./cli.ts";

function sync(cwd: string, ...args: string[]) {
  return spawnSync(
    process.execPath,
    [join(import.meta.dirname, "../cli.ts"), "sync-ui-models", ...args],
    { cwd, encoding: "utf8" },
  );
}

describe("standalone UI models", () => {
  it("matches the persisted theme choices and media validation", () => {
    expect(syncUiModels(true), "Run pnpm exec dev-tools sync-ui-models").toEqual([]);
  });

  it("previews, writes and checks the caller's models without changing stale files in check mode", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write("package.json", "{}");
    for (const source of [
      "types/src/section/social-work",
      "types/src/portfolio/themes",
      "runtime/src/storage/themePreferences",
      "types/src/portfolio/branding",
      "utils/src/helpers/safe-link",
    ]) {
      f.write(`packages/${source}.ts`, 'import "@shared/ui/theme/appearance";\n');
    }
    const model = join(f.root, "packages/ui/src/theme/model/preferences.ts");
    const preview = sync(f.root, "--dry-run");
    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("theme/model/preferences");
    expect(sync(f.root, "--check").status).toBe(1);
    expect(existsSync(model)).toBe(false);
    const result = sync(f.root);
    expect(result.status, result.stderr).toBe(0);
    expect(readFileSync(model, "utf8")).toContain('"./appearance"');
    expect(sync(f.root, "--check").status).toBe(0);
    f.write("packages/ui/src/theme/model/preferences.ts", "stale");
    expect(sync(f.root, "--check").status).toBe(1);
    expect(readFileSync(model, "utf8")).toBe("stale");
  });
});
