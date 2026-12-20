import { existsSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it, vi } from "vitest";

import { project } from "../../skills/fixture.ts";
import { forcePublish } from "./force.ts";

function setup(pending = false) {
  const f = project();
  if (pending) f.write(".changeset/release.md", '---\n"@mydevstudio/ui": patch\n---\n\nFix UI.');
  const calls: string[] = [];
  const packed: string[] = [];
  const release = {
    access: "public",
    kind: "publish",
    name: "@mydevstudio/ui",
    tag: "latest",
    version: "0.2.0",
  };
  const plan = [[release]];
  const run = (args: string[]) => {
    const cmd = args.join(" ");
    calls.push(cmd);
    if (cmd.startsWith("pnpm exec changeset publish-plan"))
      writeFileSync(args.at(-1)!, JSON.stringify({ plan, version: 1 }));
    if (args[1]?.endsWith("/pack.mjs")) writeFileSync(args.at(-1)!, "packed");
    if (cmd.startsWith("pnpm exec changeset publish ")) {
      const file = join(args.at(-1)!, "publish-plan.json");
      packed.push(JSON.parse(readFileSync(file, "utf8")).plan[0][0].tarball.path);
    }
    return "";
  };
  return { ...f, calls, packed, plan, release, run };
}

describe("local Changesets releases", () => {
  it("uses a registry-scoped token only for npm and Changesets and removes the temporary config", ({
    onTestFinished,
  }) => {
    const f = setup();
    onTestFinished(f.cleanup);
    onTestFinished(() => {
      vi.unstubAllEnvs();
    });
    vi.stubEnv("NODE_AUTH_TOKEN", undefined);
    vi.stubEnv("NPM_TOKEN", undefined);
    f.write(".env.local", "NPM_TOKEN=local-example\nUNRELATED=ignore");
    const authenticated: string[] = [];
    let config = "";
    forcePublish({}, f.root, (args, auth) => {
      if (auth?.NODE_AUTH_TOKEN) {
        authenticated.push(args[1]!);
        config = auth.npm_config_userconfig!;
        expect(auth.NODE_AUTH_TOKEN).toBe("local-example");
        expect(auth.UNRELATED).toBeUndefined();
        expect(readFileSync(config, "utf8")).toMatch(
          /^\/\/registry\.npmjs\.org\/:_authToken=\$\{NODE_AUTH_TOKEN\}\n$/,
        );
        expect(args.join(" ")).not.toContain("local-example");
      }
      return f.run(args);
    });
    expect(authenticated).toEqual(["whoami", "exec", "exec"]);
    expect(existsSync(config)).toBe(false);
    vi.stubEnv("NODE_AUTH_TOKEN", "shell-example");
    forcePublish({ dryRun: true }, f.root, (args, auth) => {
      expect(auth?.NODE_AUTH_TOKEN).toBe("shell-example");
      return f.run(args);
    });
  });
  it("publishes an unpublished version without creating a commit or pushing", ({
    onTestFinished,
  }) => {
    const f = setup();
    onTestFinished(f.cleanup);
    f.plan[0]!.push({ ...f.release, kind: "tag-only", name: "@mydevstudio/services" });
    forcePublish({}, f.root, f.run);
    expect(f.calls).not.toContain("pnpm test:publish");
    expect(f.calls.filter((cmd) => cmd.includes("pack.mjs"))).toEqual([
      expect.stringContaining("pack.mjs @mydevstudio/ui 0.2.0 "),
    ]);
    expect(f.packed).toEqual(["ui.tgz"]);
    expect(f.calls.at(-1)).toMatch(/^pnpm exec changeset publish --from-pack-dir /);
    expect(f.calls.join(" ")).not.toMatch(/changeset:version|git commit|git push/);
  });
  it("versions before packing, then commits, publishes and optionally pushes tags", ({
    onTestFinished,
  }) => {
    const f = setup(true);
    onTestFinished(f.cleanup);
    forcePublish({ push: true }, f.root, f.run);
    expect(f.calls.join("\n")).toMatch(
      /changeset:version.*pack\.mjs.*git commit.*changeset publish --from-pack-dir.*git push --follow-tags/s,
    );
  });
  it("does not commit unrelated local edits with a pending bump", ({ onTestFinished }) => {
    const f = setup(true);
    onTestFinished(f.cleanup);
    forcePublish({ dryRun: true }, f.root, f.run);
    expect(f.calls).toEqual(["pnpm changeset:status"]);
    expect(() => forcePublish({}, f.root, () => "M  unrelated.ts")).toThrow(/Commit or stash/);
  });
  it("keeps a preview read-only and refuses unexpected plans", ({ onTestFinished }) => {
    const f = setup();
    onTestFinished(f.cleanup);
    forcePublish({ dryRun: true }, f.root, f.run);
    expect(f.calls.join(" ")).not.toMatch(
      /pack\.mjs|test:publish|git commit|git push|--from-pack-dir/,
    );
    f.release.name = "@internal/lib";
    expect(() => forcePublish({}, f.root, f.run)).toThrow(/Unexpected/);
    f.plan.length = 0;
    forcePublish({}, f.root, f.run);
    expect(f.calls.join(" ")).not.toMatch(/pack\.mjs|test:publish|--from-pack-dir/);
  });
});
