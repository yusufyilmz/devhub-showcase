import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { existsSync, globSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { parseEnv } from "node:util";

import { repoRoot } from "../../shared/repository/repository.ts";

type Release = {
  kind: string;
  name: string;
  version: string;
  access: string;
  tag: string;
  tarball?: { path: string; integrity: string };
};

function npmAuth(root: string, dir: string): Record<string, string> | undefined {
  const tokenFrom = (env: Record<string, string | undefined>) =>
    env.NPM_TOKEN?.trim() || env.NODE_AUTH_TOKEN?.trim();
  let token = tokenFrom(process.env);
  for (const name of [".env.local", ".env"]) {
    if (token) break;
    const file = join(root, name);
    if (existsSync(file)) token = tokenFrom(parseEnv(readFileSync(file, "utf8")));
  }
  if (!token) return;
  const config = join(dir, "publish.npmrc");
  // biome-ignore lint/suspicious/noTemplateCurlyInString: npm expands this placeholder. Never write the token.
  writeFileSync(config, "//registry.npmjs.org/:_authToken=${NODE_AUTH_TOKEN}\n", { mode: 0o600 });
  return { NODE_AUTH_TOKEN: token, NPM_CONFIG_USERCONFIG: config, npm_config_userconfig: config };
}

function execute([bin, ...args]: string[], auth?: Record<string, string>) {
  return (
    execFileSync(bin!, args, {
      cwd: repoRoot,
      encoding: "utf8",
      env: {
        ...process.env,
        NODE_AUTH_TOKEN: undefined,
        NPM_TOKEN: undefined,
        ...auth,
      },
      stdio: bin === "git" && ["status", "diff"].includes(args[0]!) ? "pipe" : "inherit",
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
      !/^@mystudio\/(devtools|ui|services)$/.test(r.name) ||
      !/^\d+\.\d+\.\d+$/.test(r.version) ||
      r.access !== "public" ||
      r.tag !== "latest"
    )
      throw new Error(`Unexpected release for ${r.name}@${r.version}`);
  }
  return releases;
}

// Changesets owns version selection, interactive 2FA and Git tags.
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
  if (
    pending &&
    run(["git", "status", "--porcelain", "--untracked-files=all"])
      .split("\n")
      .some((line) => line && !/^\?\? \.changeset\/[^/]+\.md$/.test(line))
  )
    throw new Error("Commit or stash unrelated edits before the automatic version commit.");
  const dir = mkdtempSync(join(tmpdir(), "mystudio-release-"));
  try {
    const auth = npmAuth(root, dir);
    if (!dryRun) {
      run(["npm", "whoami", "--registry=https://registry.npmjs.org/"], auth);
      if (pending) run(["pnpm", "changeset:version"]);
    }
    const file = join(dir, "publish-plan.json");
    run(["pnpm", "exec", "changeset", "publish-plan", "--output", file], auth);
    const releases = readPlan(file);
    if (!releases.length || dryRun) return;
    for (const release of releases) {
      const path = `${release.name.slice("@mystudio/".length)}.tgz`;
      run([
        process.execPath,
        join(import.meta.dirname, "pack.mjs"),
        release.name,
        release.version,
        join(dir, path),
      ]);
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
    // A previous attempt can leave version bumps staged. HEAD still has the old versions.
    const manifests = releases.map((r) => `public-packages/${r.name.split("/")[1]}/package.json`);
    const dirty = run(["git", "diff", "--name-only", "HEAD", "--", ...manifests]).trim();
    const publish = ["pnpm", "exec", "changeset", "publish", "--from-pack-dir", dir];
    if (dirty) {
      console.log("Skipping Git tags because the release manifests are uncommitted.");
      publish.push("--no-git-tag");
    }
    run(publish, auth);
    if (push) run(["git", "push", "--follow-tags"]);
  } finally {
    rmSync(dir, { force: true, recursive: true });
  }
}
