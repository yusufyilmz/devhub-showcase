import { spawnSync } from "node:child_process";
import { chmodSync, existsSync, readFileSync, symlinkSync } from "node:fs";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../agents/skills/fixture.ts";

function client() {
  const f = project();
  f.write("package.json", JSON.stringify({ name: "sample-client", private: true }));
  f.write("README.md", "# Client\n\nIndependent application.\n");
  function run(...args: string[]) {
    return spawnSync(process.execPath, [join(import.meta.dirname, "index.ts"), ...args], {
      cwd: f.root,
      encoding: "utf8",
      env: { ...process.env, PATH: f.root + delimiter + process.env.PATH },
    });
  }
  return { ...f, run };
}

describe("standalone client", () => {
  it("loads the client's catalog renderer only for registry markers", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write("repo-cli.json", JSON.stringify({ catalogRenderer: "tools/renderer.mjs" }));
    expect(f.run("generate", "catalog").status).toBe(0);
    f.write(
      "CATALOG.md",
      "# Client\n\n<!-- BEGIN:registry:widgets -->\n<!-- END:registry:widgets -->\n",
    );
    f.write(
      "tools/renderer.mjs",
      `export default (text, data, owner) =>
      text.replace("<!-- registry:widgets -->", owner + " has " + data.count + " widgets");`,
    );
    f.write("registry.json", '{"count":5}');
    const result = f.run("generate", "catalog");
    expect(result.status, result.stderr).toBe(0);
    expect(readFileSync(join(f.root, "CATALOG.md"), "utf8")).toContain(
      "sample-client has 5 widgets",
    );
    expect(f.run("check", "catalogs").status).toBe(0);
  });

  it("never executes a renderer chosen by a separate --root snapshot", ({ onTestFinished }) => {
    const caller = client();
    const snapshot = client();
    onTestFinished(caller.cleanup);
    onTestFinished(snapshot.cleanup);
    snapshot.write("repo-cli.json", JSON.stringify({ catalogRenderer: "untrusted.mjs" }));
    snapshot.write(
      "CATALOG.md",
      "# Snapshot\n\n<!-- BEGIN:registry:widgets -->\n<!-- END:registry:widgets -->\n",
    );
    snapshot.write("untrusted.mjs", 'throw new Error("unexpected execution");');
    const result = caller.run("generate", "catalog", "--root", snapshot.root);
    expect(result.status).toBe(2);
    expect(result.stderr).toContain("Configure catalogRenderer");
  });

  it("searches documentation even without package exports or a workspace", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    const result = f.run("lookup", "Independent");
    expect(result.status, result.stderr).toBe(0);
    expect(JSON.parse(result.stdout).results[0].artifact).toBe("README.md");
  });

  it("checks a conditional root export as one entry", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write(
      "package.json",
      JSON.stringify({ exports: { default: "./mod.js", import: "./mod.js" }, name: "sample" }),
    );
    f.write("mod.js", "export const example = 1;");
    expect(f.run("check", "exports").status).toBe(0);
    f.write("package.json", JSON.stringify({ exports: { import: "./absent.js" }, name: "sample" }));
    expect(f.run("check", "exports").status).toBe(1);
  });

  it("runs host scripts with npm, preserving arguments and the exit code", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write(
      "package.json",
      JSON.stringify({
        packageManager: "npm@11.0.0",
        scripts: { "check:unit": "test-command", test: "test-command" },
      }),
    );
    chmodSync(f.write("npm", '#!/bin/sh\nprintf "%s\\n" "$@"\nexit 17\n'), 0o755);
    chmodSync(f.write("pnpm", "#!/bin/sh\nexit 23\n"), 0o755);
    for (const [args, script] of [
      [["check", "scripts", "unit"], "check:unit"],
      [["check", "unit"], "test"],
    ] as const) {
      const result = f.run(...args, "--filter", "two words");
      expect(result.status, result.stderr).toBe(17);
      expect(result.stdout.trim().split("\n")).toEqual([
        "run",
        script,
        "--",
        "--filter",
        "two words",
      ]);
    }
  });

  it("uses the npm lockfile for dependency checks without invoking pnpm", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write("package-lock.json", "{}");
    chmodSync(f.write("npm", '#!/bin/sh\necho "$@"\n'), 0o755);
    chmodSync(f.write("pnpm", "#!/bin/sh\nexit 23\n"), 0o755);
    expect(f.run("check", "security", "--prod").stdout.trim()).toBe(
      "audit --omit=dev --audit-level high",
    );
    expect(f.run("check", "outdated").stdout.trim()).toBe("outdated --omit=dev --omit=optional");
  });

  it("requires the client to select a package for UI catalogs", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    const result = f.run("generate", "catalog", "--ui");
    expect(result.status).toBe(2);
    expect(result.stderr).toContain("uiPackage");
    expect(existsSync(join(f.root, "CATALOG.md"))).toBe(false);
  });

  it("uses locally installed checks and source paths in an npm app", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write("package-lock.json", "{}");
    f.write("src/index.ts", 'import "./missing.css";');
    f.write("repo-cli.json", JSON.stringify({ health: { sources: ["src"] } }));
    for (const bin of ["depcruise", "knip"]) {
      chmodSync(f.write(`node_modules/.bin/${bin}`, '#!/bin/sh\nprintf "%s\\n" "$@"\n'), 0o755);
    }
    chmodSync(f.write("pnpm", "#!/bin/sh\nexit 23\n"), 0o755);
    const missing = f.run("check", "imports");
    expect(missing.stdout.trim().split("\n").at(-1)).toBe("src");
    expect(missing.stderr).toContain("missing-css-import");
    expect(missing.status).toBe(1);
    f.write("src/missing.css", ".sample {}");
    expect(f.run("check", "imports").status).toBe(0);
    expect(f.run("check", "circular").stdout).toContain("--cycles");
  });

  it("uses the client design library page and resolves input relative to --root", ({
    onTestFinished,
  }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write("repo-cli.json", JSON.stringify({ figma: { pages: ["9:1"] }, uiSource: "components" }));
    f.write("components/Sample.figma.ts", "// node-id=3-5");
    f.write(".config/ui-effects/component-baseline.json", "{}");
    f.write(".config/ui-effects/allowlist.json", "[]");
    f.write(".config/ui-effects/figma-snapshot.json", '{"nodes":{}}');
    const result = f.run(
      "check",
      "ui-effects",
      "--root",
      ".",
      "--figma-script",
      "--design-library",
    );
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain('exportEffects(["3:5"], "9:1")');
    f.write(".config/ui-effects/figma-export.js", "// Client exporter");
    expect(f.run("check", "ui-effects", "--figma-script").stdout).toContain("// Client exporter");
  });

  it("keeps Studio setup out of client commands", ({ onTestFinished }) => {
    const f = client();
    onTestFinished(f.cleanup);
    f.write(".env.development", "SAMPLE=true\n");
    expect(f.run("--help").stdout).not.toMatch(/^ +setup\b/m);
    expect(f.run("setup", "--development").status).not.toBe(0);
    expect(existsSync(join(f.root, ".env.development.local"))).toBe(false);
  });

  it("explains missing integration settings before running external programs", ({
    onTestFinished,
  }) => {
    const f = client();
    onTestFinished(f.cleanup);
    chmodSync(f.write("supabase", "#!/bin/sh\ntouch invoked\n"), 0o755);
    for (const [args, setting] of [
      [["generate", "types"], "supabase.typesFile"],
      [["figma", "sync-ui-models"], "uiModels"],
      [["check", "ui-effects"], "ui-effects"],
    ] as const) {
      const result = f.run(...args);
      expect(result.status).not.toBe(0);
      expect(result.stderr + result.stdout).toContain(setting);
      expect(result.stderr).not.toMatch(/at .*\.(ts|js):\d+/);
    }
    expect(existsSync(join(f.root, "invoked"))).toBe(false);
  });

  it("rejects output paths outside the project, including symlinked parents", ({
    onTestFinished,
  }) => {
    const f = client();
    const other = project();
    onTestFinished(f.cleanup);
    onTestFinished(other.cleanup);
    symlinkSync(other.root, join(f.root, "outside"));
    f.write("source.ts", "export const safe = true;");
    for (const uiSource of ["../outside", "outside"]) {
      f.write(
        "repo-cli.json",
        JSON.stringify({ uiModels: { files: { "model.ts": "source.ts" } }, uiSource }),
      );
      expect(f.run("figma", "sync-ui-models").stderr).toContain("Unsafe");
      expect(existsSync(join(other.root, "model.ts"))).toBe(false);
    }
  });
});
