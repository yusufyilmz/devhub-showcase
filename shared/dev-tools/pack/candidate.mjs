import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  mkdtempSync,
  readFileSync,
  renameSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

// pnpm resolves catalog versions, includes the workspace license and maps built exports.
// Work on that result in an empty scratch directory. Never change the workspace manifest.
export function packCandidate(folder, dir, version) {
  const scratch = mkdtempSync(join(tmpdir(), "package-preview-"));
  try {
    return prepareArchive(folder, dir, version, scratch);
  } finally {
    rmSync(scratch, { force: true, recursive: true });
  }
}

function prepareArchive(folder, dir, version, scratch) {
  const packed = join(scratch, "workspace.tgz");
  execFileSync("pnpm", ["pack", "--silent", "--out", packed], { cwd: folder });
  execFileSync("tar", ["-xzf", packed], { cwd: scratch });
  const stage = join(scratch, "package");
  const file = join(stage, "package.json");
  const workspace = JSON.parse(readFileSync(file, "utf8"));
  if (!workspace.private) throw new Error("Expected a private workspace archive.");
  const candidate = { ...workspace, publishConfig: { access: "public" }, version };
  candidate.private = undefined;
  candidate.devDependencies = undefined;
  candidate.scripts = undefined;
  writeFileSync(file, `${JSON.stringify(candidate, null, 2)}\n`);
  if (candidate.name !== "@mydevstudio/services") {
    copyFileSync(join(folder, "docs/npm.md"), join(stage, "README.md"));
  }
  const output = execFileSync(
    "npm",
    ["pack", "--offline", "--ignore-scripts", "--json", "--pack-destination", dir],
    {
      cwd: stage,
      encoding: "utf8",
      env: {
        HOME: dir,
        npm_config_globalconfig: join(dir, "global.npmrc"),
        npm_config_update_notifier: "false",
        PATH: process.env.PATH,
      },
    },
  );
  const [info] = JSON.parse(output);
  renameSync(join(dir, info.filename), join(dir, "package.tgz"));
  return workspace;
}
