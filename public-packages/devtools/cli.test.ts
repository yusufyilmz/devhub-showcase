import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

function invoke(...args: string[]) {
  return spawnSync(process.execPath, [join(import.meta.dirname, "cli.ts"), ...args], {
    encoding: "utf8",
  });
}

describe("devtools executable", () => {
  it("lists standalone checks, staged checks, verification and health", () => {
    const { status, stdout } = invoke("--help");
    expect(status).toBe(0);
    for (const heading of [
      "Project tools",
      "Git workflows",
      "Host integrations",
      "Turbo groups",
      "Standalone checks",
    ])
      expect(stdout).toContain(heading);
    for (const command of [
      "check-boundaries",
      "check-accessibility",
      "check",
      "verify",
      "health",
    ]) {
      expect(stdout).toContain(command);
    }
  });

  it("includes every registered command in the generated catalog", async () => {
    const { renderCommandCatalog } = await import("./cli/catalog.ts");
    const { program } = await import("./cli.ts");
    const catalog = renderCommandCatalog();
    for (const command of program.commands) {
      expect(catalog).toContain(`| \`devtools ${command.name()}\` |`);
    }
  });

  it.each([
    "agents",
    "catalogs",
    "checks",
    "ci",
    "clean",
    "figma",
    "kebab-folders",
    "lookup",
    "pr",
    "skills",
    "storybook",
    "sync-ui-models",
  ])("exposes %s help without running its actions", (command) => {
    const { status, stderr, stdout } = invoke(command, "--help");
    expect(status, stderr).toBe(0);
    expect(stdout).toMatch(new RegExp(`^Usage: (?:devtools )?${command}\\b`));
  });

  it("describes every command in a readable list with examples", () => {
    const { stdout } = invoke("--help");
    expect(stdout).toContain("Usage: devtools <command> [options]");
    expect(stdout).toContain("Examples");
    expect(stdout).not.toContain("[args...]");
    const checks = stdout.split("\n").filter((line) => /^ +check-/.test(line));
    expect(checks.length).toBeGreaterThan(20);
    for (const line of checks) expect(line).toMatch(/^ +check-[a-z0-9-]+ {2,}\S/);
    expect(stdout).not.toContain("\u001B[");
  });

  it("adds color only when the terminal supports it", () => {
    const { stdout } = spawnSync(
      process.execPath,
      [join(import.meta.dirname, "cli.ts"), "--help"],
      { encoding: "utf8", env: { ...process.env, FORCE_COLOR: "1", NO_COLOR: undefined } },
    );
    expect(stdout).toContain("\u001B[");
  });

  it("opens the help of a named command and rejects unknown names", () => {
    const { status, stdout } = invoke("help", "check-boundaries");
    expect(status).toBe(0);
    expect(stdout).toContain("Usage: check-boundaries");
    expect(invoke("help").stdout).toContain("Usage: devtools <command>");
    const unknown = invoke("help", "nope");
    expect(unknown.status).toBe(1);
    expect(unknown.stderr).toContain("unknown command 'nope'");
  });

  it("prints its version without taking options from commands", () => {
    const { version } = JSON.parse(
      readFileSync(join(import.meta.dirname, "package.json"), "utf8"),
    ) as { version: string };
    expect(invoke("--version").stdout.trim()).toBe(version);
    expect(invoke("lookup", "--version").stdout.trim()).not.toBe(version);
  });

  it("passes options to the selected check without starting other checks", () => {
    const { status, stdout } = invoke("check-boundaries", "--help");
    expect(status).toBe(0);
    expect(stdout).toContain("Usage: check-boundaries");
    expect(stdout).not.toContain("check-accessibility");
  });

  it("returns a nonzero status on invalid input and never runs arbitrary paths", () => {
    expect(invoke("check-../package").status).not.toBe(0);
    expect(invoke("verify", "--resume").status).not.toBe(0);
  });
});
