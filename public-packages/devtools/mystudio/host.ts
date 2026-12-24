import { createRequire } from "node:module";
import { resolve } from "node:path";

import { repoRoot } from "../shared/repository/repository.ts";
import { settings as project } from "../shared/settings.ts";

export const settings = project as typeof project & {
  generators?: { cvTemplate?: string };
  hostModules?: {
    authorableSections?: string;
    cvRenderer?: string;
    portfolioThemes?: string;
    publishedProfiles?: string;
    themeOptions?: string;
  };
};

// Optional integrations resolve through the application that owns their dependencies.
// Looking up an unrelated repository must never load that repository's code.
export function hostModule<T>(name: keyof NonNullable<typeof settings.hostModules>): T {
  const specifier = settings.hostModules?.[name];
  if (!specifier) throw new Error(`Configure hostModules.${name} in repo-cli.json.`);
  // Turbo bundles generators as CommonJS. Keep tsx external so its loader runs from its own file.
  const local = createRequire(typeof __filename === "string" ? __filename : import.meta.url);
  const { require: load }: typeof import("tsx/cjs/api") = local("tsx/cjs/api");
  const manifest = settings.hostManifest ?? "package.json";
  return load(specifier, resolve(repoRoot, manifest)) as T;
}
