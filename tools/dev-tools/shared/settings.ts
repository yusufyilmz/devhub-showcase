import { existsSync, readFileSync } from "node:fs";
import { join } from "node:path";

import { repoRoot } from "./repository.ts";

export interface SkillSettings {
  optionalAliases?: string[];
  requiredAliases?: string[];
  retiredPackages?: Record<string, string>;
}

interface RepositorySettings {
  checks?: Record<string, string>;
  exports?: Record<string, string[]>;
  generators?: {
    scope?: string;
    configScope?: string;
    packageDirectory?: string;
    componentDirectory?: string;
  };
  health?: {
    sources?: string[];
    accessibility?: string[];
    buildDirectory?: string;
    schemas?: string[];
    examples?: string[];
  };
  hostManifest?: string;
  i18n?: { project?: string; files?: string[] };
  skills?: SkillSettings;
  staged?: {
    skipAgents?: string[];
    skipCatalogs?: string[];
  };
  storybook?: {
    roots?: Record<string, string>;
    prefixes?: Record<string, string>;
    titles?: Record<string, string>;
    directory?: string;
    workspaceDirs?: string[];
    exclude?: string[];
  };
  uiPackage?: string;
}

export function readSettings(root: string): RepositorySettings {
  const file = join(root, "repo-cli.json");
  return existsSync(file) ? JSON.parse(readFileSync(file, "utf8")) : {};
}

export const settings = readSettings(repoRoot);
