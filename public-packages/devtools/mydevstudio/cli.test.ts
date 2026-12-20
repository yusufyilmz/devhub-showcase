import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { configFile } from "../shared/configs.ts";
import { repoRoot } from "../shared/repository.ts";
import { project } from "../skills/fixture.ts";

const folder = join(import.meta.dirname, "..");
const { bin } = JSON.parse(readFileSync(join(folder, "package.json"), "utf8"));

function run(cwd: string, ...args: string[]) {
  return spawnSync(process.execPath, [join(folder, bin.devtools), ...args], {
    cwd,
    encoding: "utf8",
  });
}

describe("workspace CLI", () => {
  it("offers changeset coverage only in this checkout", ({ onTestFinished }) => {
    const client = project();
    onTestFinished(client.cleanup);
    const script = JSON.parse(readFileSync(join(repoRoot, "package.json"), "utf8")).scripts;
    expect(script["verify:changeset"]).toBe("devtools verify:changeset");
    const help = run(repoRoot, "verify:changeset", "--help");
    expect(help.status, help.stderr).toBe(0);
    expect(help.stdout).toContain("--since");
    expect(run(client.root, "verify:changeset").stderr).toContain("unknown command");
    expect(run(repoRoot, "verify:changeset", "--publish").status).toBe(1);
  });

  it("only exposes archive publishing in the Studio checkout", ({ onTestFinished }) => {
    const client = project();
    onTestFinished(client.cleanup);
    const local = run(repoRoot, "publish", "--help");
    expect(local.status, local.stderr).toBe(0);
    expect(local.stdout).toContain("--resume");
    expect(local.stdout).toContain("--force");
    expect(run(repoRoot, "publish", "--force", "--publish").status).toBe(1);
    expect(run(repoRoot, "publish", "--push").status).toBe(1);
    expect(run(client.root, "publish").stderr).toContain("unknown command 'publish'");
    expect(
      run(repoRoot, "publish", "--verify", "--publish", "--dir", ".", "--version", "1.0.0").stderr,
    ).toContain("cannot be used");
  });

  it("adds setup only inside the Studio checkout, even when linked", ({ onTestFinished }) => {
    const client = project();
    onTestFinished(client.cleanup);
    client.write("package.json", '{"name":"linked-client"}');
    const local = run(repoRoot, "setup", "--help");
    expect(local.status, local.stderr).toBe(0);
    expect(local.stdout).toContain("--development");
    const linked = run(client.root, "--help");
    expect(linked.status, linked.stderr).toBe(0);
    expect(linked.stdout).toContain("check-imports");
    expect(linked.stdout).not.toContain("MyDevStudio");
    expect(run(client.root, "setup", "--help").stdout).not.toContain("--development");
    const unavailable = run(client.root, "setup");
    expect(unavailable.status).toBe(1);
    expect(unavailable.stderr).toContain("unknown command 'setup'");
  });

  it("selects the Studio dependency rules and keeps shared defaults for other checks", () => {
    expect(configFile(".dependency-cruiser.cjs")).toBe(
      join(import.meta.dirname, "configs/.dependency-cruiser.cjs"),
    );
    expect(configFile(".jscpd.json")).toBe(join(folder, "checks/configs/.jscpd.json"));
  });
});
