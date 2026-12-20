import { spawnSync } from "node:child_process";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

function invoke(...args: string[]) {
  return spawnSync(process.execPath, [join(import.meta.dirname, "cli.ts"), ...args], {
    encoding: "utf8",
  });
}

describe("dev-tools executable", () => {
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
    expect(stdout).toMatch(new RegExp(`^Usage: (?:dev-tools )?${command}\\b`));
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
