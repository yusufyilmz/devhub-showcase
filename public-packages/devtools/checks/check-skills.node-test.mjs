import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { describe, it } from "node:test";
import { fileURLToPath } from "node:url";

describe("skill validation commands", () => {
  for (const [entry, ...args] of [["./check-skills.ts"], ["../agents/skills/cli.ts", "validate"]]) {
    it(`previews, fixes and rejects broken references via ${entry}`, (t) => {
      const cwd = fs.mkdtempSync(join(tmpdir(), "skills test "));
      t.after(() => fs.rmSync(cwd, { force: true, recursive: true }));
      const dir = join(cwd, ".agents/skills/valid");
      fs.mkdirSync(dir, { recursive: true });
      const file = join(dir, "SKILL.md");
      const original = '---\nname:   valid\ndescription: "Use $$ with $&"\n---\n# Example';
      fs.writeFileSync(file, original);
      const run = (...flags) =>
        spawnSync(
          process.execPath,
          [fileURLToPath(new URL(entry, import.meta.url)), ...args, ...flags],
          { cwd, encoding: "utf8" },
        );
      const preview = run("--fix", "--dry-run");
      assert.equal(preview.status, 0, preview.stderr);
      assert.equal(fs.readFileSync(file, "utf8"), original);
      assert.equal(run("--fix").status, 0);
      assert.match(fs.readFileSync(file, "utf8"), /Use \$\$ with \$&/);
      assert.equal(run().status, 0);
      fs.appendFileSync(file, "\n[broken](missing.md)");
      assert.equal(run().status, 1);
    });
  }
});
