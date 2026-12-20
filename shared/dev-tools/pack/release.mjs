import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { constants, copyFileSync, mkdirSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// The host owns the release request. The CLI package ships neither this harness nor its inputs.
const request = new URL("../../release.json", import.meta.url);
export const releaseVersion = readVersion(readFileSync(request, "utf8"));
const packages = ["dev-tools", "services", "ui"];

function readVersion(source) {
  const { version } = JSON.parse(source);
  if (typeof version !== "string" || !/^(0|[1-9]\d*)\.(0|[1-9]\d*)\.(0|[1-9]\d*)$/.test(version)) {
    throw new Error("Expected a stable version in shared/release.json");
  }
  return version;
}

function versionIncreased(before) {
  if (!/^[a-f\d]{40}$/i.test(before)) throw new Error("Expected the previous main commit");
  const path = "shared/release.json";
  const git = (...args) => execFileSync("git", args, { encoding: "utf8" });
  // Adding the manifest records the existing release. Missing Git history must fail the check.
  if (!git("ls-tree", "--name-only", before, "--", path)) return false;
  const previous = readVersion(git("show", `${before}:${path}`));
  return releaseVersion.localeCompare(previous, "en", { numeric: true }) > 0;
}

// Ordinary local rehearsals discard their archives. CI retains only the checked bytes.
export function retainCandidate(name, dir, destination = process.env.NPM_RELEASE_DIR) {
  if (!destination) return;
  if (!packages.includes(name)) throw new Error("Unexpected package");
  mkdirSync(destination, { recursive: true });
  copyFileSync(join(dir, "package.tgz"), join(destination, `${name}.tgz`), constants.COPYFILE_EXCL);
}

const registry = "https://registry.npmjs.org";

export async function needsPublish(name, integrity, response) {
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
  const pending = await needsPublish(expected, `sha512-${digest}`, response);
  if (!pending)
    console.log(`Already published ${expected}@${releaseVersion} with the same checksum`);
  return pending ? file : undefined;
}

if (import.meta.main && process.argv[2] === "--check-version") {
  console.log(`publish=${versionIncreased(process.argv[3])}`);
} else if (import.meta.main) {
  const { GITHUB_EVENT_NAME, GITHUB_REF, GITHUB_REPOSITORY, NPM_RELEASE_DIR } = process.env;
  if (
    GITHUB_EVENT_NAME !== "push" ||
    GITHUB_REF !== "refs/heads/main" ||
    GITHUB_REPOSITORY !== "yusufyilmz/mydevstudio" ||
    !NPM_RELEASE_DIR
  ) {
    throw new Error("Publish only via the main branch release workflow");
  }
  // Check all three before the first write. A rerun can finish a partial release.
  const files = await Promise.all(packages.map((name) => prepare(name, NPM_RELEASE_DIR)));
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
