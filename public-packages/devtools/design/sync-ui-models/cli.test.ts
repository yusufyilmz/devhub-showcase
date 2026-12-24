import { spawnSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";
import { syncUiModels } from "./cli.ts";

function sync(cwd: string, ...args: string[]) {
  return spawnSync(
    process.execPath,
    [join(import.meta.dirname, "../../cli/index.ts"), "figma", "sync-ui-models", ...args],
    { cwd, encoding: "utf8" },
  );
}

describe("standalone UI models", () => {
  it("matches the persisted theme choices and media validation", () => {
    expect(syncUiModels(true), "Run pnpm exec devtools figma sync-ui-models").toEqual([]);
  });

  it("previews, writes and checks the caller's models without changing stale files in check mode", ({
    onTestFinished,
  }) => {
    const f = project();
    onTestFinished(f.cleanup);
    f.write("package.json", "{}");
    f.write(
      "repo-cli.json",
      JSON.stringify({
        uiModels: {
          files: { "theme/model/preferences.ts": "domain/themes.ts" },
          imports: { "@demo/theme": "./appearance" },
        },
        uiSource: "client/lib",
      }),
    );
    f.write("domain/themes.ts", 'import "@demo/theme";\n');
    const model = join(f.root, "client/lib/theme/model/preferences.ts");
    const preview = sync(f.root, "--dry-run");
    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("theme/model/preferences");
    expect(sync(f.root, "--check").status).toBe(1);
    expect(existsSync(model)).toBe(false);
    const result = sync(f.root);
    expect(result.status, result.stderr).toBe(0);
    expect(readFileSync(model, "utf8")).toContain('"./appearance"');
    expect(sync(f.root, "--check").status).toBe(0);
    f.write("client/lib/theme/model/preferences.ts", "stale");
    expect(sync(f.root, "--check").status).toBe(1);
    expect(readFileSync(model, "utf8")).toBe("stale");
  });
});
