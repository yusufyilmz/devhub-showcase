import { execFileSync } from "node:child_process";
import { existsSync, lstatSync, readFileSync } from "node:fs";
import { join, relative } from "node:path";

import { parseChangesetFile } from "@changesets/parse";
import { Command } from "commander";

import { repoRoot, workspacePackageDirs } from "../../shared/repository.ts";

function git(...args: string[]) {
  return execFileSync("git", args, { cwd: repoRoot, encoding: "utf8", stdio: "pipe" }).trimEnd();
}

function changedFiles(since: string) {
  const base = git("merge-base", "--", since, "HEAD");
  const paths = ["--", "public-packages", ".changeset"];
  // Compare the working tree to the branch point. Include both sides of moves and new files.
  return new Set([
    ...git("diff", "--no-renames", "--name-only", "-z", base, ...paths).split("\0"),
    ...git("ls-files", "--others", "--exclude-standard", "-z", ...paths).split("\0"),
  ]);
}

function publicPackages() {
  const packages = new Map<string, string>();
  for (const dir of workspacePackageDirs(repoRoot, ["public-packages/*"])) {
    const manifest = JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
    if (!manifest.private) packages.set(relative(repoRoot, dir), manifest.name);
  }
  return packages;
}

function ships(name: string, path: string) {
  // The workflow's upload guard runs after packaging and is never part of the archive.
  if (name === "@mystudio/devtools" && path === "pack/release.mjs") return false;
  if (/\.(?:test|node-test|spec|stories|examples|fixtures|figma|mock|mocks)\./.test(path))
    return false;
  if (/^(?:mystudio|src\/(?:assets|story-helpers))\//.test(path)) return false;
  if (/\.mdx?$/.test(path))
    return (
      ["docs/npm.md", "docs/styling.md"].includes(path) ||
      (name === "@mystudio/services" && path === "README.md")
    );
  return !/^(?:turbo\.json|vitest\.config\.|biome\.json)/.test(path);
}

function readNote(file: string) {
  const path = join(repoRoot, file);
  if (!lstatSync(path).isFile()) throw new Error(`${file} must be a regular file.`);
  const content = readFileSync(path, "utf8");
  try {
    return parseChangesetFile(content);
  } catch {
    throw new Error(`Invalid changeset in ${file}. Check the package names and bump types.`);
  }
}

function changedPackages(files: Set<string>, packages: Map<string, string>) {
  const changed = new Set<string>();
  for (const file of files) {
    const [, folder, path] = /^public-packages\/([^/]+)\/(.+)$/.exec(file) ?? [];
    const name = packages.get(`public-packages/${folder}`);
    if (name && path && ships(name, path)) changed.add(name);
  }
  return changed;
}

function coveredPackages(files: Set<string>, names: Set<string>) {
  const covered = new Set<string>();
  for (const file of files) {
    if (!/^\.changeset\/[^./][^/]*\.md$/.test(file) || file === ".changeset/README.md") continue;
    if (!existsSync(join(repoRoot, file))) continue;
    const note = readNote(file);
    for (const release of note.releases) {
      if (!names.has(release.name))
        throw new Error(`${file} names an unknown or private package: ${release.name}`);
      if (release.type === "none") continue;
      if (!note.summary) throw new Error(`Add a summary to ${file}.`);
      covered.add(release.name);
    }
  }
  return covered;
}

function verify(since: string) {
  const files = changedFiles(since);
  const packages = publicPackages();
  const changed = changedPackages(files, packages);
  const covered = coveredPackages(files, new Set(packages.values()));
  const missing = [...changed].filter((name) => !covered.has(name));
  if (missing.length)
    throw new Error(`Missing changeset for ${missing.join(", ")}. Run pnpm changeset.`);
  console.log(
    changed.size
      ? `Changesets cover ${[...changed].join(", ")}.`
      : "No public package changes require a changeset.",
  );
}

const cli = new Command("devtools verify:changeset")
  .description("Require a matching changeset for each changed public package")
  .option("--since <ref>", "Base branch or commit to compare against", "origin/main")
  .parse();
try {
  verify(cli.opts().since);
} catch (error) {
  cli.error(error instanceof Error ? error.message : "Could not verify changesets.");
}
