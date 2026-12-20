import { resolve } from "node:path";

import { describe, expect, it } from "vitest";

import { isPlatform, prePushSteps, runPrePush, selectPushBase } from "./prepush.ts";

const head = "a".repeat(40);
const base = "b".repeat(40);
const zero = "0".repeat(40);
const update = (local: string, remote: string) =>
  `refs/heads/feature ${local} refs/heads/feature ${remote}`;

describe("pre-push", () => {
  it("uses the remote commit for an existing branch", () => {
    expect(
      selectPushBase(
        update(head, base),
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toEqual({ base });
  });

  it("uses the remote main merge base for a new branch", () => {
    const mergeBase = (ref: string) => {
      expect(ref).toBe("refs/remotes/origin/main");
      return base;
    };
    expect(selectPushBase(update(head, zero), head, "origin", mergeBase, () => undefined)).toEqual({
      base,
    });
  });

  it("falls back to full checks for unavailable or divergent push bases", () => {
    expect(
      selectPushBase(
        update(head, base),
        head,
        "origin",
        () => undefined,
        () => undefined,
      ),
    ).toEqual({ base: undefined });
    expect(
      selectPushBase(
        update(head, base),
        head,
        "origin",
        () => base,
        () => head,
      ),
    ).toEqual({ base: undefined });
  });

  it("skips branch deletions and tag-only pushes", () => {
    expect(
      selectPushBase(
        update(zero, base),
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toEqual({ skip: true });
    expect(
      selectPushBase(
        `refs/tags/v1 ${head} refs/tags/v1 ${zero}`,
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toEqual({ skip: true });
  });

  it("rejects pushing a branch that does not match the checked-out commit", () => {
    expect(() =>
      selectPushBase(
        update(base, zero),
        head,
        "origin",
        () => base,
        () => base,
      ),
    ).toThrow(/checked.out/i);
  });

  const scripts = {
    "check:links": "dev-tools check-links --no-external",
    typecheck: "tsc --noEmit",
  };
  const doc = "docs/example [v1] with spaces.md";
  const scope = {
    base,
    docs: [doc],
    links: [doc, "README.md"],
    local: [],
    platform: true,
    scripts,
  };

  it("detects Turbo workspaces without a hardcoded repository name", () => {
    expect(isPlatform(new Set(["pnpm-workspace.yaml", "turbo.json"]))).toBe(true);
    expect(isPlatform(new Set(["pnpm-workspace.yaml", "turbo.jsonc"]))).toBe(true);
    expect(isPlatform(new Set(["pnpm-workspace.yaml"]))).toBe(false);
    expect(isPlatform(new Set())).toBe(false);
  });

  it("runs affected checks and validates changesets only when configured", () => {
    const steps = prePushSteps({
      ...scope,
      scripts: { ...scripts, "changeset:validate": "node validate.js" },
    });
    expect(steps).toEqual([
      [
        "exec",
        "biome",
        "check",
        "--vcs-enabled=true",
        "--vcs-client-kind=git",
        "--changed",
        `--since=${base}`,
        "--no-errors-on-unmatched",
      ],
      ["exec", "markdownlint-cli2", "--no-globs", `:${doc}`],
      ["run", "check:links", "--paths", `./${doc}`, "./README.md"],
      ["exec", "tsc", "--noEmit"],
      ["exec", "turbo", "run", "typecheck", "test", "--affected"],
      ["run", "changeset:validate"],
    ]);
    expect(prePushSteps(scope).flat()).not.toContain("changeset:validate");
  });

  it("sends changed Markdown paths to the configured docs command once", () => {
    const steps = prePushSteps({
      ...scope,
      scripts: {
        ...scripts,
        "lint:docs": "dev-tools check-docs lint",
      },
    });
    expect(steps[1]).toEqual(["run", "lint:docs", "--no-globs", doc]);
  });

  it("uses the standalone typecheck script and Vitest changed tests", () => {
    const steps = prePushSteps({ ...scope, platform: false });
    expect(steps.slice(-2)).toEqual([
      ["run", "typecheck"],
      ["exec", "vitest", "run", `--changed=${base}`],
    ]);
    expect(steps.flat()).not.toContain("turbo");
  });

  it("uses direct tools if standalone scripts are missing and runs full checks without a base", () => {
    const steps = prePushSteps({ platform: false, scripts: {} });
    expect(steps).toEqual([
      ["exec", "biome", "check", ".", "--no-errors-on-unmatched"],
      ["exec", "markdownlint-cli2", "**/*.{md,mdx}"],
      ["exec", "node", resolve(import.meta.dirname, "../links/cli.ts"), "--no-external"],
      ["exec", "tsc", "--noEmit"],
      ["exec", "vitest", "run"],
    ]);
  });

  it("does not use affected flags without an available base", () => {
    const steps = prePushSteps({
      platform: true,
      scripts: { ...scripts, "lint:docs": "markdownlint-cli2" },
    });
    expect(steps[1]).toEqual(["run", "lint:docs"]);
    expect(steps.at(-1)).toEqual(["exec", "turbo", "run", "typecheck", "test"]);
  });

  it("includes local edits without expanding a scoped check to the entire repository", () => {
    const steps = prePushSteps({ ...scope, local: ["tools/demo.ts"] });
    expect(steps[0]).toContain("--changed");
    expect(steps[1]).toEqual([
      "exec",
      "biome",
      "check",
      "--no-errors-on-unmatched",
      "./tools/demo.ts",
    ]);
  });

  it("uses full checks for multiple branches with different comparison bases", () => {
    const other = "c".repeat(40);
    const updates = `${update(head, base)}\nrefs/heads/another ${head} refs/heads/another ${other}`;
    expect(
      selectPushBase(
        updates,
        head,
        "origin",
        (ref) => ref,
        (ref) => ref,
      ),
    ).toEqual({ base: undefined });
  });

  it("omits markdown lint when no Markdown files changed", () => {
    const commands = prePushSteps({ ...scope, docs: [], links: [] }).flat();
    expect(commands).not.toContain("markdownlint-cli2");
    expect(commands).not.toContain("check:links");
  });

  it("stops immediately and propagates the first failed command", () => {
    const calls: string[][] = [];
    const result = runPrePush([["first"], ["second"], ["third"]], (args) => {
      calls.push(args);
      return args[0] === "second" ? 17 : 0;
    });
    expect(result).toBe(17);
    expect(calls).toEqual([["first"], ["second"]]);
  });
});
