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
]) {
  cpSync(resolve(root, asset), resolve(output, asset), { recursive: true });
}

// Shared tool settings sit beside the package in the repository.
cpSync(resolve(root, "../configs"), resolve(output, "configs"), { recursive: true });
