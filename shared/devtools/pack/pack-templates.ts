import { cpSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");

// Start each archive from a clean build so renamed commands are not shipped twice.
rmSync(output, { force: true, recursive: true });

for (const asset of [
  "agents/templates",
  "biome",
  "catalog/templates",
  "checks/configs",
  "checks/ui-effects/figma-export.js",
  "generators/templates",
  "skills/templates",
  "tsconfig",
]) {
  cpSync(resolve(root, asset), resolve(output, asset), {
    filter: (source) => source !== resolve(root, "biome/README.md"),
    recursive: true,
  });
}
