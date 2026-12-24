import { execFileSync, spawnSync } from "node:child_process";
import { unlinkSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../agents/skills/fixture.ts";

function repository() {
  const fixture = project();
  const { root, write } = fixture;
  const git = (...args: string[]) =>
    execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.com", ...args], {
      cwd: root,
      encoding: "utf8",
    });
  const note = (name: string, type = "patch", summary = "Fix an issue.") =>
    `---\n"@mystudio/${name}": ${type}\n---\n\n${summary}\n`;
  git("init", "-q", "-b", "main");
  write("pnpm-workspace.yaml", 'packages: ["public-packages/*", "packages/*"]');
  for (const name of ["ui", "services", "devtools"]) {
    write(`public-packages/${name}/package.json`, JSON.stringify({ name: `@mystudio/${name}` }));
  }
  write(".changeset/existing.md", note("ui"));
  write("public-packages/ui/src/button.tsx", "export {};");
  const original = write("public-packages/services/src/old.ts", "export {};");
  git("add", ".");
  git("commit", "-qm", "base");
  git("switch", "-qc", "feature");
  const check = (ref = "main") =>
    spawnSync(
      process.execPath,
      [join(import.meta.dirname, "verify-changeset.ts"), "--since", ref],
      { cwd: root, encoding: "utf8" },
    );
  return { ...fixture, check, git, note, original };
}

describe("verify:changeset", () => {
  it("does not count an existing UI note for an unstaged UI edit", ({ onTestFinished }) => {
    const f = repository();
    onTestFinished(f.cleanup);
    f.write("public-packages/ui/src/button.tsx", "export const button = true;");
    expect(f.check()).toMatchObject({
      status: 1,
      stderr: expect.stringContaining("Missing changeset for @mystudio/ui. Run pnpm changeset."),
    });
    f.write(".changeset/button.md", f.note("ui"));
    expect(f.check().status).toBe(0);
  });

  it("requires a matching new note for each public package, including local and deleted files", ({
    onTestFinished,
  }) => {
    const f = repository();
    onTestFinished(f.cleanup);
    f.write("public-packages/ui/src/new.tsx", "export {};");
    expect(f.check()).toMatchObject({
      status: 1,
      stderr: expect.stringContaining("@mystudio/ui"),
    });
    f.write(".changeset/other.md", f.note("services"));
    expect(f.check().status).toBe(1);
    unlinkSync(f.original);
    f.git("add", "public-packages");
    f.git("commit", "-qm", "update UI and delete service");
    f.write(".changeset/other.md", f.note("ui"));
    expect(f.check().stderr).toContain("@mystudio/services");
    f.write(
      ".changeset/other.md",
      f.note("ui").replace(": patch", ': patch\n"@mystudio/services": minor'),
    );
    f.write("public-packages/devtools/cli/index.ts", "export {};");
    f.git("add", "public-packages/devtools/cli/index.ts");
    expect(f.check().stderr).toContain("@mystudio/devtools");
    f.write(".changeset/tools.md", f.note("devtools"));
    expect(f.check().status).toBe(0);
  });

  it("rejects malformed, unknown, empty, none and missing-summary notes for a package change", ({
    onTestFinished,
  }) => {
    const f = repository();
    onTestFinished(f.cleanup);
    f.write("public-packages/ui/src/button.css", ".button {}");
    for (const content of [
      "bad",
      f.note("typo"),
      f.note("ui", "tiny"),
      "---\n---\n",
      f.note("ui", "none"),
      f.note("ui", "patch", ""),
    ]) {
      f.write(".changeset/invalid.md", content);
      expect(f.check().status, content).toBe(1);
    }
  });

  it("allows unrelated work and fails on an unavailable comparison ref", ({ onTestFinished }) => {
    const f = repository();
    onTestFinished(f.cleanup);
    for (const path of [
      "apps/studio/src/app.ts",
      "packages/lib/src/index.ts",
      "public-packages/ui/src/link.test.tsx",
      "public-packages/ui/src/link.stories.tsx",
      "public-packages/devtools/mystudio/ci/check.ts",
      "public-packages/devtools/mystudio/pack/release.mjs",
    ]) {
      f.write(path, "export {};");
    }
    expect(f.check().status).toBe(0);
    expect(f.check("missing").status).not.toBe(0);
  });
});
