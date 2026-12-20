import { execFileSync, spawnSync } from "node:child_process";
import { chmodSync, existsSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join, resolve } from "node:path";

import { describe, expect, it } from "vitest";

function fixture() {
  const root = mkdtempSync(join(tmpdir(), "health-cli-"));
  execFileSync("git", ["init", "-q"], { cwd: root });
  const commands = ["//#check:todos", "//#check:css", "//#lint:docs", "//#check:bundle-size"];
  writeFileSync(
    join(root, "turbo.json"),
    JSON.stringify({ tasks: { "//#health:tasks": { dependsOn: commands } } }),
  );
  const turbo = join(root, "turbo");
  const tasks = [
    { command: "<NONEXISTENT>", dependencies: commands, taskId: "//#health:tasks" },
    ...commands.map((taskId) => ({ command: "example", dependencies: [], taskId })),
  ];
  writeFileSync(turbo, `#!/bin/sh\necho '${JSON.stringify({ tasks })}'\n`);
  chmodSync(turbo, 0o755);
  return {
    clean: () => rmSync(root, { force: true, recursive: true }),
    root,
    run(file: string, args: string[] = [], directory?: string) {
      return spawnSync(process.execPath, [resolve(import.meta.dirname, file), ...args], {
        cwd: root,
        encoding: "utf8",
        env: {
          ...process.env,
          HEALTH_RESULTS_DIR: directory,
          PATH: root + delimiter + process.env.PATH,
        },
      });
    },
  };
}

describe("health command", () => {
  it("lists tasks from Turbo without running collectors or writing reports", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.clean);
    const list = f.run("check-health.ts", ["--list"]);
    expect(list.status, list.stderr).toBe(0);
    expect(list.stdout.trim().split("\n")).toEqual([
      "check:todos  example",
      "check:css  example",
      "lint:docs  example",
      "check:bundle-size  example",
    ]);
    expect(existsSync(join(f.root, "reports"))).toBe(false);
  });

  it("does nothing outside a health run when the internal scan is requested", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.clean);
    writeFileSync(join(f.root, "turbo.json"), "{}");
    const scan = f.run("check-health.ts", ["--scan-sources"]);
    expect(scan.status, scan.stderr).toBe(0);
    expect(scan.stdout).toBe("");
    expect(existsSync(join(f.root, "sources.json"))).toBe(false);
    expect(existsSync(join(f.root, "reports"))).toBe(false);
  });

  it("uses the shared scan in Turbo and live files when run standalone", ({ onTestFinished }) => {
    const f = fixture();
    onTestFinished(f.clean);
    const file = join(f.root, "example.ts");
    writeFileSync(file, "// TODO sensitive\n");
    expect(f.run("./check-todos.ts").status).toBe(1);
    const scan = f.run("check-health.ts", ["--scan-sources", "--results-dir", f.root]);
    expect(scan.status, scan.stderr).toBe(0);
    writeFileSync(file, "export const message = 'clean';");
    const shared = f.run("./check-todos.ts", ["--results-dir", f.root], join(f.root, "ignored"));
    expect(shared.status, shared.stderr).toBe(0);
    const data = readFileSync(join(f.root, "check%3Atodos.json"), "utf8");
    expect(data).not.toContain("sensitive");
    expect(JSON.parse(data).status).toBe("review");
    expect(JSON.parse(data).findings).toEqual(["example.ts:1 TODO"]);
    expect(f.run("./check-todos.ts").status).toBe(0);
    expect(existsSync(join(f.root, "reports"))).toBe(false);
  });

  it("reports CSS findings from the shared scan and keeps the standalone check strict", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.clean);
    writeFileSync(join(f.root, "styles.css"), ".orphan { color: red; }");
    expect(f.run("check-unused.ts", ["--css"]).status).toBe(1);
    expect(f.run("check-health.ts", ["--scan-sources"], f.root).status).toBe(0);
    const scan = f.run("check-unused.ts", ["--css"], f.root);
    expect(scan.status, scan.stderr).toBe(0);
    expect(JSON.parse(readFileSync(join(f.root, "check%3Acss.json"), "utf8"))).toMatchObject({
      findings: ["styles.css .orphan"],
      name: "check:css",
      status: "review",
    });
  });

  it("runs both size checks by default and selects files and bundle independently", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.clean);
    const files = f.run("./check-size.ts", ["--files"]);
    expect(files.status, files.stderr).toBe(0);
    expect(files.stdout).toContain("Source files over 500 lines");
    expect(files.stdout).not.toContain("No build found");
    const bundle = f.run("./check-size.ts", ["--bundle"]);
    expect(bundle.status).toBe(1);
    expect(bundle.stdout).toContain("No build found");
    expect(bundle.stdout).not.toContain("Source files over 500 lines");
    const both = f.run("./check-size.ts");
    expect(both.status).toBe(1);
    expect(both.stdout).toContain("Source files over 500 lines");
    expect(both.stdout).toContain("No build found");
  });

  it("distinguishes a missing build from a failed collector and keeps raw errors private", ({
    onTestFinished,
  }) => {
    const f = fixture();
    onTestFinished(f.clean);
    expect(f.run("./check-size.ts", ["--bundle"], f.root).status).toBe(0);
    expect(JSON.parse(readFileSync(join(f.root, "check%3Abundle-size.json"), "utf8")).status).toBe(
      "skipped",
    );
    writeFileSync(
      join(f.root, "repo-cli.json"),
      JSON.stringify({
        health: { examples: ["private-example"], schemas: ["private-schema"] },
      }),
    );
    const failed = f.run("./check-env.ts", [], f.root);
    expect(failed.status).toBe(2);
    const data = readFileSync(join(f.root, "check%3Aenv.json"), "utf8");
    expect(JSON.parse(data).status).toBe("incomplete");
    expect(data + failed.stderr + failed.stdout).not.toContain("private-schema");
    expect(existsSync(join(f.root, "reports"))).toBe(false);
  });
});
