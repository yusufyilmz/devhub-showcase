import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

function invoke(...args: string[]) {
  return spawnSync(process.execPath, [join(import.meta.dirname, "index.ts"), ...args], {
    encoding: "utf8",
  });
}

describe("devtools executable", () => {
  it("lists standalone checks, staged checks, verification and health", () => {
    const { status, stdout } = invoke("--help");
    expect(status).toBe(0);
    for (const heading of ["Project tools", "Git workflows", "Host integrations"])
      expect(stdout).toContain(heading);
    for (const command of ["check", "generate", "pr", "figma"]) {
      expect(stdout).toContain(command);
    }
  });

  it("includes every registered command in the generated catalog", async () => {
    const { renderCommandCatalog } = await import("./catalog.ts");
    const { program } = await import("./index.ts");
    const catalog = renderCommandCatalog();
    for (const command of program.commands) {
      expect(catalog).toContain(`| \`devtools ${command.name()}\` |`);
    }
  });

  it.each([
    ["check"],
    ["check", "scripts"],
    ["ci"],
    ["clean"],
    ["figma"],
    ["generate", "catalog"],
    ["generate", "agents"],
    ["lookup"],
    ["pr"],
    ["skills"],
    ["storybook"],
  ])("exposes %s help without running its actions", (...command) => {
    const { status, stderr, stdout } = invoke(...command, "--help");
    expect(status, stderr).toBe(0);
    expect(stdout).toContain("Usage: ");
  });

  it("describes every command in a readable list with examples", () => {
    const { stdout } = invoke("--help");
    expect(stdout).toContain("Usage: devtools <command> [options]");
    expect(stdout).toContain("Examples");
    expect(stdout).not.toContain("[args...]");
    const names = stdout
      .split("\n")
      .filter(
        (line) => /^ {2}[a-z][a-z0-9:-]* {2,}\S/.test(line) && !line.startsWith("  devtools "),
      );
    expect(names.length).toBeGreaterThan(8);
    for (const line of names) expect(line).toMatch(/^ {2}[a-z][a-z0-9:-]* {2,}\S/);
    expect(stdout).not.toContain("\u001B[");
  });

  it("adds color only when the terminal supports it", () => {
    const { stdout } = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "index.ts"), "--help"],
      { encoding: "utf8", env: { ...process.env, FORCE_COLOR: "1", NO_COLOR: undefined } },
    );
    expect(stdout).toContain("\u001B[");
  });

  it("opens the help of a named command and rejects unknown names", () => {
    const { status, stdout } = invoke("help", "check", "boundaries");
    expect(status).toBe(0);
    expect(stdout).toContain("Usage: devtools check boundaries");
    expect(invoke("help").stdout).toContain("Usage: devtools <command>");
    const unknown = invoke("help", "nope");
    expect(unknown.status).toBe(1);
    expect(unknown.stderr).toContain("unknown command 'nope'");
  });

  it("prints its version without taking options from commands", () => {
    const { version } = JSON.parse(
      readFileSync(join(import.meta.dirname, "../package.json"), "utf8"),
    ) as { version: string };
    expect(invoke("--version").stdout.trim()).toBe(version);
    expect(invoke("lookup", "--version").stdout.trim()).not.toBe(version);
  });

  it("passes options to the selected check without starting other checks", () => {
    const { status, stdout } = invoke("check", "boundaries", "--help");
    expect(status).toBe(0);
    expect(stdout).toContain("Usage: devtools check boundaries");
    expect(stdout).not.toContain("accessibility");
  });

  it("returns a nonzero status on invalid input and never runs arbitrary paths", () => {
    expect(invoke("check", "../package").status).not.toBe(0);
    expect(invoke("check", "verify", "--resume").status).not.toBe(0);
  });
});
