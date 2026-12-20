import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../skills/fixture.ts";
import { configFile } from "./configs.ts";

describe("check presets", () => {
  it("uses the selected root's custom preset directory with per-file defaults", ({
    onTestFinished,
  }) => {
    const host = project();
    onTestFinished(host.cleanup);
    host.write("repo-cli.json", JSON.stringify({ checkConfigDirectory: "quality" }));
    const knip = host.write("quality/knip.json", "{}");
    expect(configFile("knip.json", host.root)).toBe(knip);
    expect(configFile(".depcheckrc", host.root)).toBe(
      join(import.meta.dirname, "../checks/configs/.depcheckrc"),
    );
    host.write("repo-cli.json", JSON.stringify({ checkConfigDirectory: "../outside" }));
    expect(() => configFile("knip.json", host.root)).toThrow("Unsafe project path");
  });

  it("uses only the overrides supplied by the selected project", ({ onTestFinished }) => {
    const host = project();
    onTestFinished(host.cleanup);
    const knip = host.write("tools/configs/knip.json", "{}");
    expect(configFile("knip.json", host.root)).toBe(knip);
    expect(configFile(".depcheckrc", host.root)).toBe(
      join(import.meta.dirname, "../checks/configs/.depcheckrc"),
    );
  });

  it("reads the indexed Markdown rules during a staged check", ({ onTestFinished }) => {
    const index = project();
    onTestFinished(index.cleanup);
    const preset = index.write(
      "public-packages/devtools/checks/configs/.markdownlint-cli2.jsonc",
      "{}",
    );
    expect(configFile(".markdownlint-cli2.jsonc", index.root)).toBe(preset);
  });
});
