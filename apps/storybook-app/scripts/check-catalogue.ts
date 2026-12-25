import { existsSync, readFileSync } from "node:fs";
import { resolve } from "node:path";
import { fileURLToPath } from "node:url";

import {
  readMigrationRegister,
  registerList,
  storybookVariants,
} from "../src/guide/migration-register.ts";

const indexPath = process.argv[2];
if (!indexPath) throw new Error("Pass the path to Storybook's generated index.json.");

const repository = new URL("../../../", import.meta.url);
const storybook = fileURLToPath(new URL("apps/storybook-app/", repository));
const ui = new URL("public-packages/ui/", repository);
const register = new URL("docs/figma/ui-migration-register.csv", ui);
const rows = readMigrationRegister(readFileSync(register, "utf8"));
const { entries } = JSON.parse(readFileSync(indexPath, "utf8")) as {
  entries: Record<string, { type: string; importPath: string }>;
};

const errors: string[] = [];
const { exports: exportsMap } = JSON.parse(readFileSync(new URL("package.json", ui), "utf8"));
function validateExport(name: string, label: string) {
  const subpath = name.replace("@mystudio/ui/", "./");
  if (!(subpath in exportsMap)) errors.push(`${label}: missing UI export ${name}`);
}
const catalog = new URL(".agents/skills/using-mystudio-ui/references/CATALOG.md", repository);
for (const line of readFileSync(catalog, "utf8").split("\n")) {
  if (!line.startsWith("| ")) continue;
  const label = line.split("|")[1]?.trim() ?? "UI catalogue";
  const entry = /\[Entry\]\(([^)]+)\)/.exec(line)?.[1];
  if (entry && !existsSync(new URL(entry, catalog)))
    errors.push(`${label}: missing entry ${entry}`);
  for (const [name] of line.matchAll(/@mystudio\/ui\/[\w-]+/g)) validateExport(name, label);
  for (const [, id] of line.matchAll(/path=\/story\/([\w-]+)/g)) {
    if (id && entries[id]?.type !== "story") errors.push(`${label}: missing story ${id}`);
  }
}
const canonicalNodes = new Set<string>();
let mappedVariants = 0;
let indexedFamilies = 0;

for (const row of rows) {
  const { family, figma, figma_nodes: node } = row;
  for (const field of ["source", "prop_sources", "stories", "tests", "css", "code_connect"]) {
    for (const file of registerList(row[field] ?? "")) {
      if (!existsSync(new URL(file, repository)))
        errors.push(`${family}: missing ${field} file ${file}`);
    }
  }
  for (const name of registerList(row.export)) validateExport(name, family);
  const storyIds = registerList(row.story_ids);
  const paths = registerList(row.stories).map((path) => resolve(fileURLToPath(repository), path));
  const variantNodes = new Set(registerList(row.variants).map((variant) => variant.split(" ")[0]));
  const mappedNodes = new Set<string>();

  if (canonicalNodes.has(node)) errors.push(`${family}: duplicate canonical Figma master ${node}`);
  canonicalNodes.add(node);
  const url = new URL(figma);
  if (
    url.hostname !== "www.figma.com" ||
    url.searchParams.get("node-id") !== node.replace(":", "-")
  )
    errors.push(`${family}: Figma URL does not match ${node}`);
  if (storyIds.length) indexedFamilies++;

  for (const id of storyIds) {
    const entry = entries[id];
    if (entry?.type !== "story" || !paths.includes(resolve(storybook, entry.importPath))) {
      errors.push(`${family}: ${id} is missing from its registered story file`);
    }
  }
  for (const { nodeId, storyId } of storybookVariants(row.storybook_variants)) {
    if (!variantNodes.has(nodeId) || mappedNodes.has(nodeId) || !storyIds.includes(storyId)) {
      errors.push(`${family}: invalid variant mapping ${nodeId} → ${storyId}`);
    }
    mappedNodes.add(nodeId);
    mappedVariants++;
  }
}

if (errors.length) {
  for (const error of errors) console.error(error);
  process.exitCode = 1;
} else {
  console.log(
    `Validated ${indexedFamilies}/${rows.length} indexed families and ${mappedVariants} variant links.`,
  );
}
