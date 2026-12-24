import { spawnSync } from "node:child_process";
import { readFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

import { project } from "../../skills/fixture.ts";
import { classifyChanges, currentDeployment, deploymentSelection } from "./changes.ts";

describe("Studio deployment selection", () => {
  it("takes deployment inputs and output paths from its caller", ({ onTestFinished }) => {
    const f = project();
    onTestFinished(f.cleanup);
    const output = f.write("job output", "");
    const summary = f.write("step summary", "");
    const event = f.write("event.json", '{"inputs":{"application":"studio"}}');
    const result = spawnSync(
      process.execPath,
      [
        join(import.meta.dirname, "changes.ts"),
        "--event-name",
        "workflow_dispatch",
        "--event-path",
        event,
        "--head",
        "a".repeat(40),
        "--github-output",
        output,
        "--step-summary",
        summary,
      ],
      { encoding: "utf8", env: { NODE_ENV: "test" } },
    );
    expect(result.status, result.stderr).toBe(0);
    expect(readFileSync(output, "utf8")).toContain("studio=true");
    expect(readFileSync(summary, "utf8")).toContain("manual selection");
  });

  it("selects only Studio for app and shared changes and skips unrelated paths", () => {
    expect(classifyChanges(["apps/devstudio/package.json"])).toEqual({ studio: true });
    expect(classifyChanges(["public-packages/devtools/vitest/support/vitest-setup.ts"])).toEqual({
      studio: true,
    });
    expect(classifyChanges(["public-packages/ui/src/index.ts"])).toEqual({ studio: true });
    expect(classifyChanges(["public-packages/devtools/mystudio/ci/changes.ts"])).toEqual({
      studio: true,
    });
    expect(classifyChanges(["apps/storybook-app/package.json", "docs/guide.md"])).toEqual({
      studio: false,
    });
  });

  it("takes app name and paths from the command line", () => {
    const run = (...args: string[]) =>
      spawnSync(process.execPath, [join(import.meta.dirname, "changes.ts"), ...args], {
        encoding: "utf8",
        env: { NODE_ENV: "test" },
      });
    const portfolio = ["--paths", "--app", "mydevportfolio", "--app-path", "apps/devportfolio/"];
    for (const [file, studio, mydevportfolio] of [
      ["apps/devportfolio/src/app/layout.tsx", false, true],
      ["apps/devstudio/src/app/layout.tsx", true, false],
      ["packages/pageforge/src/document/portfolio/index.ts", true, true],
      ["public-packages/ui/src/styles/foundation.css", true, true],
    ] as const) {
      expect(classifyChanges([file])).toEqual({ studio });
      expect(JSON.parse(run(...portfolio, file).stdout)).toEqual({ mydevportfolio });
    }
    const rules = ["--app", "docs", "--app-path", "apps/docs/", "--shared-path", "libs/"];
    expect(run("--paths", ...rules, "apps/docs/a.md").stdout.trim()).toBe('{"docs":true}');
    expect(run("--paths", ...rules, "libs/x.ts").stdout.trim()).toBe('{"docs":true}');
    expect(run("--paths", ...rules, "apps/other/a.ts").stdout.trim()).toBe('{"docs":false}');
    expect(run("--paths", "public-packages/ui/a.ts").stdout.trim()).toBe('{"studio":true}');
  });

  it("keeps all and studio dispatches compatible and rejects retired targets", () => {
    const select = (application: string) =>
      deploymentSelection("workflow_dispatch", { inputs: { application } }, "", ".");
    for (const app of ["all", "studio"]) expect(select(app).studio).toBe(true);
    expect(() => select("fitness")).toThrow("Unknown application");
    expect(() => currentDeployment(".", "fitness", "")).toThrow("Unknown application");
  });

  it("selects Studio when push history is missing", () => {
    expect(deploymentSelection("push", {}, "", ".").studio).toBe(true);
  });
});
