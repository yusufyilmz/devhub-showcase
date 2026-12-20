import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { repoRoot } from "../../shared/repository.ts";

type Release = {
  kind: string;
  name: string;
  version: string;
  access: string;
  tag: string;
  tarball?: { path: string; integrity: string };
};

function execute([bin, ...args]: string[], dir?: string) {
  return (
    execFileSync(bin!, args, {
      cwd: repoRoot,
      encoding: "utf8",
      env: dir ? { ...process.env, NPM_RELEASE_DIR: dir } : process.env,
      stdio: args[0] === "status" ? "pipe" : "inherit",
    }) ?? ""
  );
}

function readPlan(path: string): Release[] {
  const { version, plan } = JSON.parse(readFileSync(path, "utf8"));
  if (version !== 1 || !Array.isArray(plan)) throw new Error("Unexpected Changesets plan");
  const releases: Release[] = plan.flat().filter((r: Release) => r.kind !== "tag-only");
  for (const r of releases) {
    if (
      r.kind !== "publish" ||
      !/^@mydevstudio\/(devtools|ui|services)$/.test(r.name) ||
      !/^\d+\.\d+\.\d+$/.test(r.version) ||
      r.access !== "public" ||
      r.tag !== "latest"
    )
      throw new Error(`Unexpected release for ${r.name}@${r.version}`);
  }
  return releases;
}

// Changesets owns version selection, interactive 2FA and Git tags. Use the same
// tested tarballs as CI instead of repacking the workspace with its source exports.
export function forcePublish(
  { dryRun, push }: { dryRun?: boolean; push?: boolean },
  root = repoRoot,
  run = execute,
) {
  const pending = globSync(".changeset/*.md", { cwd: root }).some(
    (p) => p !== ".changeset/README.md",
  );
  if (dryRun && pending) {
    run(["pnpm", "changeset:status"]);
    return;
  }
  if (!dryRun) {
    if (
      pending &&
      run(["git", "status", "--porcelain", "--untracked-files=all"])
        .split("\n")
        .some((line) => line && !/^\?\? \.changeset\/[^/]+\.md$/.test(line))
    )
      throw new Error("Commit or stash unrelated edits before the automatic version commit.");
    run(["npm", "whoami", "--registry=https://registry.npmjs.org/"]);
    if (pending) run(["pnpm", "changeset:version"]);
  }
  const dir = mkdtempSync(join(tmpdir(), "mydevstudio-release-"));
  try {
    const file = join(dir, "publish-plan.json");
    run(["pnpm", "exec", "changeset", "publish-plan", "--output", file]);
    const releases = readPlan(file);
    if (!releases.length || dryRun) return;
    run(["pnpm", "test:publish"], dir);
    for (const release of releases) {
      const path = `${release.name.slice("@mydevstudio/".length)}.tgz`;
      const bytes = readFileSync(join(dir, path));
      release.tarball = {
        integrity: `sha256-${createHash("sha256").update(bytes).digest("base64")}`,
        path,
      };
    }
    writeFileSync(file, JSON.stringify({ plan: [releases], version: 1 }));
    if (pending) {
      run([
        "git",
        "add",
        "-A",
        "--",
        ".changeset",
        ":(glob)public-packages/*/package.json",
        ":(glob)public-packages/*/CHANGELOG.md",
        "pnpm-lock.yaml",
      ]);
      run(["git", "commit", "-m", "chore: version public packages"]);
    }
    run(["pnpm", "exec", "changeset", "publish", "--from-pack-dir", dir]);
    if (push) run(["git", "push", "--follow-tags"]);
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
}
