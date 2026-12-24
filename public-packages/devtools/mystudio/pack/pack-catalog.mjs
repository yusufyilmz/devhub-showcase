// Catalogs in catalogOutputs are generated outside their package. npm clients still need them inside
// the package. Run from the package folder while packing, then again with --clean.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, posix, relative, resolve, sep } from "node:path";

const root = resolve(import.meta.dirname, "../../../..");
const directory = process.cwd();
const target = join(directory, "CATALOG.md");

if (process.argv.includes("--clean")) rmSync(target, { force: true });
else {
  const json = (file) => JSON.parse(readFileSync(file, "utf8"));
  const { name } = json(join(directory, "package.json"));
  const output = json(join(root, "repo-cli.json")).catalogOutputs?.[name];
  if (!output) throw new Error(`Add ${name} to catalogOutputs in repo-cli.json.`);
  const from = relative(root, directory).split(sep).join("/");
  const local = readFileSync(join(root, output), "utf8").replace(
    /\]\((?![a-z][a-z\d+.-]*:|[#/])([^)\s#]+)/gi,
    (_link, path) => `](${posix.relative(from, posix.join(posix.dirname(output), path)) || "."}`,
  );
  writeFileSync(target, local);
}
