import { execFileSync, spawnSync } from "node:child_process";
import fs from "node:fs";
import os from "node:os";
import path, { delimiter } from "node:path";
import { fileURLToPath } from "node:url";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

const cli = fileURLToPath(new URL("../check-unused.ts", import.meta.url));
let root: string;

function write(file: string, content: string): void {
  const target = path.join(root, file);
  fs.mkdirSync(path.dirname(target), { recursive: true });
  fs.writeFileSync(target, content);
}

function checkDocs() {
  return spawnSync(process.execPath, [cli, "--docs"], { cwd: root, encoding: "utf8" });
}

describe("unused docs check", () => {
  beforeEach(() => {
    root = fs.mkdtempSync(path.join(os.tmpdir(), "unused-docs-"));
    execFileSync("git", ["init", "--quiet"], { cwd: root });
  });

  afterEach(() => fs.rmSync(root, { force: true, recursive: true }));

  it.each([
    [[], true, true, true],
    [["--files", "--docs"], true, true, false],
    [["--docs", "--css"], false, true, true],
    [["--files"], true, false, false],
    [["--css"], false, false, true],
  ] as const)(
    "runs the selected checks for %j and preserves failures",
    (args, files, docs, css) => {
      write("docs/orphan.md", "# Orphan");
      write("example.css", ".unused {}");
      write("pnpm", '#!/bin/sh\necho "Knip $*"\nexit 3\n');
      fs.chmodSync(path.join(root, "pnpm"), 0o755);
      const result = spawnSync(
        process.execPath,
        [path.join(import.meta.dirname, "../../cli/index.ts"), "check", "unused", ...args],
        {
          cwd: root,
          encoding: "utf8",
          env: {
            ...process.env,
            HEALTH_RESULTS_DIR: "",
            PATH: root + delimiter + process.env.PATH,
          },
        },
      );
      expect(result.status, result.stderr).toBe(files ? 3 : 1);
      expect(result.stdout.includes("Knip exec knip")).toBe(files);
      expect(result.stderr.includes("docs/orphan.md")).toBe(docs);
      expect(result.stdout.includes("example.css .unused")).toBe(css);
    },
  );

  it("reports only docs without an incoming local link from another file", () => {
    write(".gitignore", "docs/generated/\n");
    write(
      ".agents/plans/current.md",
      "[Guide][guide]\n[guide]: /packages/example/docs/guide%20one.mdx?view=1#heading\n",
    );
    write("README.md", "[Docs](docs/)\n`[Example](docs/orphan.md)`\n");
    write("docs/README.md", "# Docs");
    write("docs/generated/ignored.md", "[Orphan](../orphan.md)");
    write("docs/orphan.md", "[Self](orphan.md)\n[Heading](#heading)");
    write("packages/example/docs/guide one.mdx", "# Heading");
    write("packages/example/notes.md", "# Notes");

    const result = checkDocs();

    expect(result.status).toBe(1);
    expect(result.stderr).toContain("docs/orphan.md");
    expect(result.stderr).not.toContain("guide one.mdx");
    expect(result.stderr).not.toContain("docs/README.md");
    expect(result.stderr).not.toContain("docs/generated/ignored.md");
    expect(result.stderr).not.toContain("notes.md");
  });

  it("passes when every existing doc is linked, even with a staged doc deleted locally", () => {
    write("README.md", "[Guide](docs/guide.md)");
    write("docs/guide.md", "# Guide");
    write("docs/deleted.md", "# Deleted");
    execFileSync("git", ["add", "docs/deleted.md"], { cwd: root });
    fs.unlinkSync(path.join(root, "docs/deleted.md"));

    const result = checkDocs();

    expect(result.status).toBe(0);
    expect(result.stdout).toContain("No unlinked docs found.");
  });
});
