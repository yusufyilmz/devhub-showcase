import fs from "node:fs";
import { join, relative } from "node:path";

import { describe, expect, it, onTestFinished } from "vitest";

import { skillCatalogs } from "../../generators/catalog/installed.ts";
import { runCli } from "../../testing/support/run-cli.ts";
import { project } from "./fixture.ts";
import { sharedSkills } from "./install.ts";

const cli = join(import.meta.dirname, "cli.ts");
const names = Object.keys(sharedSkills);
const ui = ".agents/skills/using-mystudio-ui";

function app() {
  const f = project();
  onTestFinished(f.cleanup);
  f.write("package.json", "{}");
  for (const { marker, package: name } of Object.values(skillCatalogs)) {
    f.write(`node_modules/${name}/package.json`, '{"version":"1.0.0"}');
    f.write(
      `node_modules/${name}/CATALOG.md`,
      `<!-- BEGIN:${marker} -->\n\n${"Long row. ".repeat(3000)}\n\n<!-- END:${marker} -->\n`,
    );
  }
  return {
    ...f,
    exists: (file: string) => fs.existsSync(join(f.root, file)),
    install: (...args: string[]) => runCli(cli, ["install", ...args], { cwd: f.root }),
    read: (file: string) => fs.readFileSync(join(f.root, file), "utf8"),
    validate: () => runCli(cli, ["validate"], { cwd: f.root }),
  };
}

describe("skills install", () => {
  it("installs the named skills without repository-only files", () => {
    const f = app();
    expect(f.run("./cli.ts", "install", ...names).status).toBe(0);
    for (const [name, files] of Object.entries(sharedSkills)) {
      const installed = fs
        .readdirSync(join(f.root, ".agents/skills", name), {
          recursive: true,
          withFileTypes: true,
        })
        .filter((entry) => entry.isFile())
        .map((entry) =>
          relative(join(f.root, ".agents/skills", name), join(entry.parentPath, entry.name)),
        )
        .sort();
      expect(installed).toEqual(
        [...files, ...(name in skillCatalogs ? ["references/CATALOG.md"] : [])].sort(),
      );
    }
  });

  it("keeps this repository out of the general skills", async () => {
    const f = app();
    await f.install(...names);
    for (const [name, files] of Object.entries(sharedSkills)) {
      if (name in skillCatalogs || name === "developing-page") continue;
      for (const file of files)
        expect(f.read(`.agents/skills/${name}/${file}`), `${name}/${file}`).not.toMatch(
          /(?<![@-])mystudio|PageForge|Mezatonline|devstudio|public-packages/i,
        );
    }
  });

  it("also installs the skills a named skill links to", async () => {
    const f = app();
    const result = await f.install("save-tokens");
    expect(result.status).toBe(0);
    expect(result.stdout).toContain("Also installing");
    expect(fs.readdirSync(join(f.root, ".agents/skills")).sort()).toEqual([
      "compact-context",
      "create-skill",
      "repository-lookup",
      "save-tokens",
    ]);
  });

  it("validates each skill installed on its own", async () => {
    for (const name of names) {
      const f = app();
      f.write("DESIGN.md", "# Design\n");
      expect((await f.install(name)).status, name).toBe(0);
      const result = await f.validate();
      expect(result.stdout + result.stderr, name).toContain("0 errors, 0 warnings");
    }
  }, 120_000);

  it("passes validation once the app has a design guide", async () => {
    const f = app();
    expect((await f.install(...names)).stdout).toContain("DESIGN.md");
    expect((await f.validate()).status).toBe(1);
    f.write("DESIGN.md", "# Design\n");
    const complete = await f.validate();
    expect(complete.stdout + complete.stderr).toContain("0 errors, 0 warnings");
    expect(complete.status).toBe(0);
    expect((await f.install(...names)).stdout).not.toContain("DESIGN.md");
  });

  it("installs the skill but fails when the package has no catalog", async () => {
    const f = app();
    fs.rmSync(join(f.root, "node_modules/@mystudio/services/CATALOG.md"));
    const result = await f.install("using-mystudio-services");
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("@mystudio/services@1.0.0 does not include a catalog");
    expect(f.exists(".agents/skills/using-mystudio-services/SKILL.md")).toBe(true);
  });

  it("refreshes the catalog after a package update", async () => {
    const f = app();
    await f.install("using-mystudio-ui");
    f.write("node_modules/@mystudio/ui/package.json", '{"version":"1.1.0"}');
    expect((await f.install("using-mystudio-ui")).status).toBe(0);
    expect(f.read(`${ui}/references/CATALOG.md`)).toContain("@mystudio/ui@1.1.0");
  });

  it("lists the available names and writes nothing without one", async () => {
    const f = app();
    const result = await f.install();
    expect(result.status).toBe(1);
    for (const name of names) expect(result.stderr).toContain(name);
    expect(f.exists(".agents")).toBe(false);
  });

  it("installs only the named skill and rejects an unknown one before writing", async () => {
    const f = app();
    const unknown = await f.install("using-mystudio-ui", "repo-sections");
    expect(unknown.status).toBe(1);
    expect(unknown.stderr).toContain("repo-sections");
    expect(f.exists(".agents")).toBe(false);
    expect((await f.install("using-mystudio-ui")).status).toBe(0);
    expect(fs.readdirSync(join(f.root, ".agents/skills"))).toEqual(["using-mystudio-ui"]);
  });

  it("writes nothing on a dry run", async () => {
    const f = app();
    const result = await f.install("using-mystudio-ui", "--dry-run");
    expect(result.status).toBe(0);
    expect(result.stdout).toContain(`Would write ${ui}/SKILL.md`);
    expect(f.exists(".agents")).toBe(false);
  });

  it("changes nothing when run again", async () => {
    const f = app();
    await f.install(...names);
    const result = await f.install(...names);
    expect(result.status).toBe(0);
    expect(result.stdout).not.toContain("Wrote");
  });

  it("keeps an edited skill whole until forced, and never replaces the host file", async () => {
    const f = app();
    f.write(`${ui}/SKILL.md`, "local edit\n");
    f.write(`${ui}/references/evaluation.md`, "local cases\n");
    const kept = await f.install(...names);
    expect(kept.status).toBe(1);
    expect(kept.stdout + kept.stderr).toContain("--force");
    expect(f.read(`${ui}/SKILL.md`)).toBe("local edit\n");
    expect(f.exists(`${ui}/references/host.md`)).toBe(false);
    // Other skills are still installed.
    expect(f.exists(".agents/skills/developing-page/SKILL.md")).toBe(true);

    f.write(`${ui}/references/host.md`, "# Our notes\n");
    expect((await f.install("using-mystudio-ui", "--force")).status).toBe(0);
    expect(f.read(`${ui}/SKILL.md`)).toContain("name: using-mystudio-ui");
    expect(f.read(`${ui}/references/host.md`)).toBe("# Our notes\n");
    expect(f.read(`${ui}/references/evaluation.md`)).toBe("local cases\n");
  });
});
