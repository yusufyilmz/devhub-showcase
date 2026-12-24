import { cpSync, readdirSync, rmSync } from "node:fs";
import { resolve } from "node:path";

import { sharedSkills } from "../../agents/skills/install.ts";

const root = resolve(import.meta.dirname, "../..");
const output = resolve(root, "dist");

// Start each archive from a clean build so renamed commands are not shipped twice.
rmSync(output, { force: true, recursive: true });

// The check defaults sit directly in .config/.
const checkDefaults = readdirSync(resolve(root, ".config"), { withFileTypes: true })
  .filter((entry) => entry.isFile() && entry.name !== ".DS_Store")
  .map((entry) => `.config/${entry.name}`);

for (const asset of [
  "agents/instructions/templates",
  "lint",
  "generators/catalog/templates",
  ...checkDefaults,
  "design/ui-effects/figma-export.js",
  "generators/templates",
  "agents/skills/templates",
  "compile/typescript",
]) {
  cpSync(resolve(root, asset), resolve(output, asset), {
    filter: (source) => source !== resolve(root, "lint/README.md"),
    recursive: true,
  });
}

// `devtools skills install` copies these into other apps. Repository-only files stay here.
const skills = resolve(root, "../../.agents/skills");
for (const [name, files] of Object.entries(sharedSkills)) {
  for (const file of files) {
    cpSync(resolve(skills, name, file), resolve(output, "agents/skills/shared", name, file));
  }
}
