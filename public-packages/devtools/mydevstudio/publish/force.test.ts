import { readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { describe, expect, it } from "vitest";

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
  const run = (args: string[], dir?: string) => {
    const cmd = args.join(" ");
    calls.push(cmd);
    if (cmd.startsWith("pnpm exec changeset publish-plan"))
      writeFileSync(args.at(-1)!, JSON.stringify({ plan, version: 1 }));
    if (cmd === "pnpm test:publish") writeFileSync(join(dir!, "ui.tgz"), "verified");
    if (cmd.startsWith("pnpm exec changeset publish ")) {
      const file = join(args.at(-1)!, "publish-plan.json");
      packed.push(JSON.parse(readFileSync(file, "utf8")).plan[0][0].tarball.path);
    }
    return "";
  };
  return { ...f, calls, packed, plan, release, run };
}

describe("local Changesets releases", () => {
  it("publishes an unpublished version without creating a commit or pushing", ({
    onTestFinished,
  }) => {
    const f = setup();
    onTestFinished(f.cleanup);
    forcePublish({}, f.root, f.run);
    expect(f.calls).toContain("pnpm test:publish");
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
      /changeset:version.*test:publish.*git commit.*changeset publish --from-pack-dir.*git push --follow-tags/s,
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
    expect(f.calls.join(" ")).not.toMatch(/test:publish|git commit|git push|--from-pack-dir/);
    f.release.name = "@internal/lib";
    expect(() => forcePublish({}, f.root, f.run)).toThrow(/Unexpected/);
    f.plan.length = 0;
    forcePublish({}, f.root, f.run);
    expect(f.calls).not.toContain("pnpm test:publish");
  });
});
