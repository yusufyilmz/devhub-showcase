import { execFileSync, spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

const entry = fileURLToPath(new URL("./check-conventions.ts", import.meta.url));
let root: string;

function write(file: string, content = "export const value = 1;\n") {
  mkdirSync(dirname(join(root, file)), { recursive: true });
  writeFileSync(join(root, file), content);
}

function check(...args: string[]) {
  return spawnSync(process.execPath, [entry, "--root", root, ...args], { encoding: "utf8" });
}

describe("check conventions", () => {
  beforeAll(() => {
    root = mkdtempSync(join(tmpdir(), "conventions-cli-"));
    write("repo-cli.json", JSON.stringify({ sourceFolders: { "tools/kit": ["checks"] } }));
    write("tools/kit/checks/Bad_Name.ts", 'export * from "./missing";\n');
  });

  afterAll(() => {
    rmSync(root, { force: true, recursive: true });
  });

  it("reports naming errors in a source root that has no src folder", () => {
    const result = check("--json");
    expect(JSON.parse(result.stdout)).toEqual([
      expect.objectContaining({ file: "tools/kit/checks/Bad_Name.ts", rule: "file-naming" }),
    ]);
    expect(result.status).toBe(1);
  });

  it("rejects an unknown rule instead of reporting zero findings", () => {
    const result = check("--rule", "barrel-imports");
    expect(result.stderr).toContain("Allowed choices are");
    expect(result.status).toBe(1);
  });

  it("accepts the import-paths alias", () => {
    expect(check("--rule", "import-paths").stderr).toContain("0 error(s)");
  });
});

describe("check conventions --changed", () => {
  let repo: string;
  // Hooks export GIT_DIR, which would point these commands at the real repository.
  const env = Object.fromEntries(
    Object.entries(process.env).filter(([key]) => !key.startsWith("GIT_")),
  );
  const git = (...args: string[]) =>
    execFileSync("git", ["-c", "user.name=Test", "-c", "user.email=test@example.com", ...args], {
      cwd: repo,
      env,
    });
  const add = (file: string) => {
    mkdirSync(dirname(join(repo, file)), { recursive: true });
    writeFileSync(join(repo, file), "export const value = 1;\n");
  };
  const found = (...args: string[]) => {
    const result = spawnSync(
      process.execPath,
      [entry, "--root", repo, "--json", "--changed", ...args],
      { encoding: "utf8", env },
    );
    return JSON.parse(result.stdout).map((issue: { file: string }) => issue.file);
  };

  beforeAll(() => {
    repo = mkdtempSync(join(tmpdir(), "conventions-changed-"));
    git("init", "--quiet");
    add("src/Old_Name.ts");
    git("add", ".");
    git("commit", "--quiet", "-m", "base");
    git("update-ref", "refs/remotes/origin/main", "HEAD");
    add("src/Committed_Name.ts");
    git("add", ".");
    git("commit", "--quiet", "-m", "branch");
    add("src/Pending_Name.ts");
  });

  afterAll(() => {
    rmSync(repo, { force: true, recursive: true });
  });

  it("checks only uncommitted files by default", () => {
    expect(found()).toEqual(["src/Pending_Name.ts"]);
  });

  it("adds the files committed on the branch with --all", () => {
    expect(found("--all")).toEqual(["src/Committed_Name.ts", "src/Pending_Name.ts"]);
  });

  it("fails when the pull request base is missing", () => {
    git("update-ref", "-d", "refs/remotes/origin/main");
    const result = spawnSync(process.execPath, [entry, "--root", repo, "--changed", "--all"], {
      encoding: "utf8",
      env,
    });
    expect(result.stderr).toContain("No merge base with origin/main");
    expect(result.status).toBe(1);
  });

  it("rejects --all without --changed", () => {
    const result = spawnSync(process.execPath, [entry, "--root", repo, "--all"], {
      encoding: "utf8",
      env,
    });
    expect(result.stderr).toContain("--all needs --changed");
    expect(result.status).toBe(1);
  });
});
