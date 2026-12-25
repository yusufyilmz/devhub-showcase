import { existsSync, globSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

import { workspacePackageDirs } from "../../shared/repository/repository.ts";

type Target = string | Record<string, string>;
type Exports = Record<string, Target>;

/** `exports.config.json` beside a package manifest. A package without this file is left alone. */
interface ExportsConfig {
  $comment?: string;
  /** Exports that the folder rule cannot name: single files, stylesheets and extra names. */
  exports?: Exports;
  /** Top folders whose name stays in the import path, such as `./sections/career`. */
  nested?: string[];
  /** Explicit deeper public folders, exported by their full source-relative path. */
  publicFolders?: string[];
  /** Publish `types` beside `default` for each module. */
  publishTypes?: boolean;
  /** Folders without an automatic name: private ones, or ones named in `exports`. */
  skip?: string[];
}

interface Manifest {
  exports?: Exports;
  name?: string;
  publishConfig?: Record<string, unknown>;
}

const configFile = "exports.config.json";
const settings = new Set([
  "$comment",
  "exports",
  "nested",
  "publicFolders",
  "publishTypes",
  "skip",
]);

function readConfig(directory: string): ExportsConfig {
  const config: ExportsConfig = JSON.parse(readFileSync(join(directory, configFile), "utf8"));
  const unknown = Object.keys(config).filter((key) => !settings.has(key));
  if (unknown.length) throw new Error(`Unknown setting in ${configFile}: ${unknown.join(", ")}`);
  return config;
}

/** Public name to source target, from `src/<name>/index.ts` and `src/<group>/<name>/index.ts`. */
function sourceExports(directory: string, config: ExportsConfig): Exports {
  const { exports: listed = {}, nested = [], publicFolders = [], skip = [] } = config;
  const files = globSync(["src/*/index.{ts,tsx}", "src/*/*/index.{ts,tsx}"], { cwd: directory })
    .map((file) => file.replaceAll("\\", "/"))
    .filter((file) => !file.includes("/__"))
    .sort();
  const folderOf = (file: string) => file.slice("src/".length, file.lastIndexOf("/"));
  for (const folder of publicFolders) {
    if (!/^[a-zA-Z0-9_-]+(?:\/[a-zA-Z0-9_-]+)+$/.test(folder))
      throw new Error(`Invalid public folder: ${folder}`);
    const candidates = ["ts", "tsx"].map((ext) => `src/${folder}/index.${ext}`);
    const matches = candidates.filter((file) => existsSync(join(directory, file)));
    if (matches.length !== 1) throw new Error(`Expected one index for public folder: ${folder}`);
    const file = matches[0];
    if (file && !files.includes(file)) files.push(file);
  }
  const folders = new Set(files.map(folderOf));
  const stale = skip.filter((folder) => !folders.has(folder));
  if (stale.length)
    throw new Error(`Skipped folders have no index file in src: ${stale.join(", ")}`);

  const result = new Map<string, Target>(
    Object.entries(listed).map(([name, target]) => [
      name,
      typeof target === "string" ? target : conditions(Object.entries(target)),
    ]),
  );
  for (const file of files) {
    const folder = folderOf(file);
    if (skip.includes(folder)) continue;
    const [group = "", child] = folder.split("/");
    const name = `./${child && !nested.includes(group) && !publicFolders.includes(folder) ? child : folder}`;
    const taken = result.get(name);
    if (taken !== undefined)
      throw new Error(
        `${name} is used by both ${JSON.stringify(taken)} and ./${file}. Rename one or add it to skip in ${configFile}.`,
      );
    result.set(name, `./${file}`);
  }
  return Object.fromEntries([...result].sort(([a], [b]) => (a < b ? -1 : 1)));
}

function publishedPath(target: string) {
  return target.replace(/^\.\/src\//, "./dist/").replace(/(?<!\.d)\.tsx?$/, ".js");
}

/** Resolvers use the first condition that matches, so `default` must come last. */
function conditions(entries: [string, string][]): Target {
  return Object.fromEntries(
    entries.sort(([a], [b]) => Number(a === "default") - Number(b === "default")),
  );
}

function publishedTarget(target: Target, types = false): Target {
  if (typeof target !== "string")
    return conditions(
      Object.entries(target).map(([condition, path]) => [condition, publishedPath(path)]),
    );
  const output = publishedPath(target);
  return types && output.endsWith(".js")
    ? conditions([
        ["types", output.replace(/\.js$/, ".d.ts")],
        ["default", output],
      ])
    : output;
}

/** Fills `exports` and `publishConfig.exports` for each workspace package with a config file. */
export function generateExports({ check = false, root }: { check?: boolean; root: string }) {
  const directories = workspacePackageDirs(root);
  const updates = (directories.length ? directories : [root])
    .filter((directory) => existsSync(join(directory, configFile)))
    .map((directory) => {
      const file = join(directory, "package.json");
      const current = readFileSync(file, "utf8");
      const manifest: Manifest = JSON.parse(current);
      const name = manifest.name ?? directory;
      try {
        const config = readConfig(directory);
        const previous = Object.keys(manifest.exports ?? {});
        const entries = sourceExports(directory, config);
        manifest.exports = entries;
        manifest.publishConfig = {
          ...manifest.publishConfig,
          exports: Object.fromEntries(
            Object.entries(entries).map(([key, target]) => [
              key,
              publishedTarget(target, config.publishTypes),
            ]),
          ),
        };
        const output = `${JSON.stringify(manifest, null, 2)}\n`;
        return {
          file,
          output,
          result: {
            added: Object.keys(entries).filter((key) => !previous.includes(key)),
            changed: output !== current,
            name,
            removed: previous.filter((key) => !(key in entries)),
          },
        };
      } catch (error) {
        throw new Error(`${name}: ${error instanceof Error ? error.message : String(error)}`, {
          cause: error,
        });
      }
    });
  // Every package is resolved before the first write, so an error leaves all manifests as they were.
  if (!check)
    for (const { file, output, result } of updates) if (result.changed) writeFileSync(file, output);
  return updates.map(({ result }) => result);
}
