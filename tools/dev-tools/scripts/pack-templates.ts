import { cpSync, rmSync } from "node:fs";
import { resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const output = resolve(root, "dist");

// Start each archive from a clean build so renamed commands are not shipped twice.
rmSync(output, { force: true, recursive: true });

for (const asset of [
  "agents/templates",
  "catalog/templates",
  "generators/templates",
  "skills/templates",
  "checks/depcheck/.depcheckrc",
  "checks/architecture/.dependency-cruiser.cjs",
  "checks/duplicates/.jscpd.json",
  "checks/docs/.markdownlint-cli2.jsonc",
  "checks/unused/knip.json",
  "checks/ui-effects/figma-export.js",
  "checks/ui-effects/component-baseline.json",
  "checks/ui-effects/figma-snapshot.json",
  "checks/ui-effects/allowlist.json",
]) {
  cpSync(resolve(root, asset), resolve(output, asset), { recursive: true });
}
