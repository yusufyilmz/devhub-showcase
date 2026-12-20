import { readdir, writeFile } from "node:fs/promises";
import path from "node:path";

import { createConsoleUI } from "../shared/logger/console-ui.ts";
import { repositoryRoot } from "../shared/repository.ts";

const root = repositoryRoot(import.meta.dirname);
const uiSrc = path.join(root, "packages/ui/src");

type Group = { skip?: string[]; extra?: string[] };
const GROUPS: Record<string, Group> = {
  buttons: {},
  content: {},
  customizers: {},
  feedback: {},
  forms: { skip: ["field", "lines-field", "select-field", "index.ts"] },
  layout: { skip: ["reveal-card"] },
  navigation: {
    extra: ['export { MobileMenu } from "./navbar/MobileMenu";'],
  },
  overlays: { skip: ["radix-dialog"] },
};

async function listComponentDirs(group: string, options: Group) {
  const groupDir = path.join(uiSrc, group);
  const entries = await readdir(groupDir, { withFileTypes: true });
  const skip = new Set(options.skip ?? []);
  skip.add("index.ts");
  return entries
    .filter((entry) => entry.isDirectory() && !skip.has(entry.name))
    .map((entry) => entry.name)
    .sort();
}

async function writeGroupIndex(group: string, options: Group) {
  const dirs = await listComponentDirs(group, options);
  const lines = [...dirs.map((name) => `export * from "./${name}";`), ...(options.extra ?? [])];
  const file = path.join(uiSrc, group, "index.ts");
  await writeFile(file, `${lines.join("\n")}\n`);
}

for (const [group, options] of Object.entries(GROUPS)) {
  await writeGroupIndex(group, options);
}

const componentsBarrel = `export * from "../buttons";
export * from "../forms";
export * from "../feedback";
export * from "../overlays";
export * from "../layout";
export * from "../navigation";
export * from "../content";
export * from "../customizers";
export * from "../cards";
`;

await writeFile(path.join(uiSrc, "components/index.ts"), componentsBarrel);

const formsEntry = `export { EmptyState } from "../feedback/empty-state";
export { Field } from "./field";
export { LinesField } from "./lines-field";
export { SelectField } from "./select-field";
export * from "./calendar";
export * from "./checkbox";
export * from "./contact-form";
export * from "./form";
export * from "./input";
export * from "./input-otp";
export * from "./label";
export * from "./login-form";
export * from "./radio-button";
export * from "./radio-group";
export * from "./select";
export * from "./slider";
export * from "./text-field";
export * from "./textarea";
`;

await writeFile(path.join(uiSrc, "forms/index.ts"), formsEntry);

createConsoleUI("ui").success("Wrote group index.ts files and updated components/forms barrels.");
