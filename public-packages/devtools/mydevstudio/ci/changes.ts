import {
  type ChangeRules,
  classifyChanges as classify,
  currentDeployment as current,
  main,
  deploymentSelection as select,
} from "../../ci/changes.ts";

export { changedPaths } from "../../ci/changes.ts";

/** This repository's rules. Other repositories pass their own to `devtools ci changes`. */
export const studioRules: ChangeRules = {
  app: "studio",
  appPaths: ["apps/my-dev-studio/"],
  sharedFiles: [
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "turbo.json",
    "biome.json",
    ".npmrc",
    ".node-version",
    ".nvmrc",
    ".vercelignore",
    ".env.development",
  ],
  sharedPaths: ["packages/", "public-packages/", ".github/workflows/", ".github/actions/"],
};

export const classifyChanges = (paths: readonly string[]) => classify(paths, studioRules);
export const deploymentSelection = (
  ...args: [string, Parameters<typeof select>[1], string, string]
) => select(...args, studioRules);
export const currentDeployment = (cwd: string, application: string, head: string) =>
  current(cwd, application, head, studioRules);

if (import.meta.main) main(process.argv.slice(2), studioRules);
