import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { constants, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

const packages = ["devtools", "services", "ui"];
const repository = "yusufyilmz/mydevstudio";

export function isReleaseMerge(pr, sha) {
  return (
    pr?.state === "closed" &&
    Boolean(pr.merged_at) &&
    pr.base?.ref === "main" &&
    pr.base.repo?.full_name === repository &&
    pr.user?.login === "github-actions[bot]" &&
    pr.head?.repo?.full_name === repository &&
    pr.head.ref === "changeset-release/main" &&
    /^[a-f\d]{40}$/.test(sha) &&
    pr.merge_commit_sha === sha
  );
}

function readVersion(name, source) {
  const manifest = JSON.parse(source);
  if (
    manifest.name !== `@mydevstudio/${name}` ||
    manifest.private ||
    manifest.publishConfig?.access !== "public"
  ) {
    throw new Error(`Expected the public @mydevstudio/${name} workspace`);
  }
  const { version } = manifest;
  if (typeof version !== "string" || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) {
    throw new Error(`Expected a stable version in public-packages/${name}/package.json`);
  }
  return version;
}

// A release PR consumes its changesets. A manifest edit alone (including migration)
// must never publish a package. Only validation needs the Changesets dependency.
async function selectedReleases(before) {
  if (!/^[a-f\d]{40}$/i.test(before)) throw new Error("Expected the previous main commit");
  const { parseChangesetFile } = await import("@changesets/parse");
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  const deleted = git(
    "diff",
    "--name-only",
    "-z",
    "--diff-filter=D",
    "--no-renames",
    before,
    "--",
    ".changeset",
  );
  const requested = new Set();
  for (const file of deleted.split("\0")) {
    if (!/^\.changeset\/[^./][^/]*\.md$/.test(file) || file === ".changeset/README.md") continue;
    const { releases } = parseChangesetFile(git("show", `${before}:${file}`));
    for (const { name, type } of releases) {
      if (type !== "none") requested.add(name);
    }
  }
  return packages.filter((name) => {
    if (!requested.has(`@mydevstudio/${name}`)) return false;
    const path = `public-packages/${name}/package.json`;
    const previous = readVersion(name, git("show", `${before}:${path}`));
    const current = readVersion(name, readFileSync(path, "utf8"));
    return current.localeCompare(previous, "en", { numeric: true }) > 0;
  });
}

// Ordinary local rehearsals discard their archives. CI retains only the checked bytes.
export function retainCandidate(name, dir, destination = process.env.NPM_RELEASE_DIR) {
  if (!destination) return;
  if (!packages.includes(name)) throw new Error("Unexpected package");
  mkdirSync(destination, { recursive: true });
  copyFileSync(join(dir, "package.tgz"), join(destination, `${name}.tgz`), constants.COPYFILE_EXCL);
}

const registry = "https://registry.npmjs.org";

export async function needsPublish(name, releaseVersion, integrity, response) {
  if (response.status === 404) return true;
  if (!response.ok) throw new Error(`Registry returned ${response.status} for ${name}`);
  const metadata = await response.json();
  const published = metadata.versions[releaseVersion];
  if (published) {
    if (published.dist.integrity !== integrity) {
      throw new Error(`${name}@${releaseVersion} already has different contents`);
    }
    return false;
  }
  const latest = metadata["dist-tags"]?.latest;
  if (latest && releaseVersion.localeCompare(latest, "en", { numeric: true }) < 0) {
    throw new Error(`${name}@${releaseVersion} is older than latest`);
  }
  return true;
}

async function prepare(name, directory) {
  const releaseVersion = readVersion(
    name,
    readFileSync(`public-packages/${name}/package.json`, "utf8"),
  );
  const file = resolve(directory, `${name}.tgz`);
  const pkg = JSON.parse(
    execFileSync("tar", ["-xOzf", file, "package/package.json"], { encoding: "utf8" }),
  );
  const expected = `@mydevstudio/${name}`;
  if (
    pkg.name !== expected ||
    pkg.version !== releaseVersion ||
    pkg.private ||
    pkg.scripts ||
    pkg.publishConfig?.access !== "public" ||
    pkg.publishConfig.registry
  ) {
    throw new Error(`Unexpected release manifest for ${expected}`);
  }
  const digest = createHash("sha512").update(readFileSync(file)).digest("base64");
  const response = await fetch(`${registry}/@mydevstudio%2f${name}`, {
    redirect: "error",
    signal: AbortSignal.timeout(30_000),
  });
  const pending = await needsPublish(expected, releaseVersion, `sha512-${digest}`, response);
  if (!pending)
    console.log(`Already published ${expected}@${releaseVersion} with the same checksum`);
  return pending ? file : undefined;
}

if (import.meta.main && process.argv[2] === "--check-merge") {
  const pulls = JSON.parse(readFileSync(0, "utf8"));
  const sha = process.env.GITHUB_SHA;
  if (pulls.some((pr) => isReleaseMerge(pr, sha))) console.log(`merge=${sha}`);
} else if (import.meta.main && process.argv[2] === "--check-version") {
  console.log(`releases=${(await selectedReleases(process.argv[3])).join(",")}`);
} else if (import.meta.main) {
  const { GITHUB_EVENT_NAME, GITHUB_REF, GITHUB_REPOSITORY, NPM_RELEASE_DIR } = process.env;
  if (
    GITHUB_EVENT_NAME !== "push" ||
    GITHUB_REF !== "refs/heads/main" ||
    GITHUB_REPOSITORY !== repository ||
    !NPM_RELEASE_DIR ||
    !/^[a-f\d]{40}$/.test(process.env.GITHUB_SHA) ||
    process.env.NPM_RELEASE_MERGE !== process.env.GITHUB_SHA
  ) {
    throw new Error("Publish only via the main branch release workflow");
  }
  const selected = new Set(process.env.NPM_RELEASE_PACKAGES?.split(","));
  if (!selected.size || [...selected].some((name) => !packages.includes(name))) {
    throw new Error("Expected a list of shared packages to publish");
  }
  // Check every selected archive before the first write. A rerun can finish a partial release.
  const files = await Promise.all([...selected].map((name) => prepare(name, NPM_RELEASE_DIR)));
  for (const file of files) {
    if (file)
      execFileSync(
        "npm",
        [
          "publish",
          file,
          "--access=public",
          "--provenance",
          "--ignore-scripts",
          `--registry=${registry}`,
        ],
        { cwd: NPM_RELEASE_DIR, stdio: "inherit" },
      );
  }
}
