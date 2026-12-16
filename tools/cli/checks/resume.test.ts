import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { CHECK_ALL_STEPS, runCheckAll, validateVerifyArgs } from "./resume.ts";

const packageScripts = JSON.parse(
  readFileSync(new URL("../../../package.json", import.meta.url), "utf8"),
).scripts as Record<string, string>;
const turboConfig = JSON.parse(
  readFileSync(new URL("../../../turbo.json", import.meta.url), "utf8"),
);

describe("repository verification", () => {
  it("uses the canonical quality, security, test and build steps exactly once", () => {
    expect(CHECK_ALL_STEPS).toEqual(["check:verify", "test", "build:verify"]);
    for (const script of CHECK_ALL_STEPS) {
      expect(packageScripts[script]).toBeDefined();
    }
    expect(packageScripts["check:verify"]).toBe(
      "turbo run '//#check:static' '//#check:security' '//#check:secrets' --env-mode=loose && pnpm check:types",
    );
    expect(turboConfig.global.ui).toBe("tui");
    expect(turboConfig.tasks["//#check:security"].cache).toBe(false);
    expect(turboConfig.tasks["//#check:secrets"].cache).toBe(false);
    expect(packageScripts["build:verify"]).toBe("turbo run build storybook-app#build-storybook");
    expect(packageScripts["verify:full"]).toBe("pnpm verify && pnpm audit:quality");
    expect(packageScripts["verify:affected"]).toBe(
      "pnpm check:quick && pnpm typecheck:affected && pnpm test:affected",
    );
    expect(packageScripts.postbuild).toBeUndefined();
  });

  it("logs each step and preserves the failing exit code", () => {
    const lines: string[] = [];
    const log = {
      error: (message: string) => lines.push(`error ${message}`),
      start: (message: string) => lines.push(`start ${message}`),
      success: (message: string) => lines.push(`success ${message}`),
    };

    const code = runCheckAll({
      log,
      run: (script) => (script === "test" ? 2 : 0),
      steps: ["check:ci", "test", "build"],
    });

    expect(code).toBe(2);
    expect(lines).toEqual([
      "start 1/3 check:ci",
      "success check:ci passed",
      "start 2/3 test",
      "error test failed with exit 2. Rerun pnpm verify to recheck every step.",
    ]);
  });

  it("starts from the first check after a failed run", () => {
    const steps = ["check:ci", "test", "build"];
    const first: string[] = [];
    const retry: string[] = [];

    expect(
      runCheckAll({
        run: (script) => {
          first.push(script);
          return script === "test" ? 1 : 0;
        },
        steps,
      }),
    ).toBe(1);

    expect(
      runCheckAll({
        run: (script) => {
          retry.push(script);
          return 0;
        },
        steps,
      }),
    ).toBe(0);
    expect(first).toEqual(["check:ci", "test"]);
    expect(retry).toEqual(steps);
  });

  it("runs all steps on every successful invocation", () => {
    const ran: string[] = [];
    const run = (script: string) => {
      ran.push(script);
      return 0;
    };

    expect(runCheckAll({ run, steps: CHECK_ALL_STEPS })).toBe(0);
    expect(runCheckAll({ run, steps: CHECK_ALL_STEPS })).toBe(0);
    expect(ran).toEqual([...CHECK_ALL_STEPS, ...CHECK_ALL_STEPS]);
  });

  it("accepts the legacy --fresh flag but rejects unsupported options", () => {
    expect(() => validateVerifyArgs([])).not.toThrow();
    expect(() => validateVerifyArgs(["--fresh"])).not.toThrow();
    expect(() => validateVerifyArgs(["--", "--fresh"])).not.toThrow();
    expect(() => validateVerifyArgs(["--resume"])).toThrow();
  });
});
