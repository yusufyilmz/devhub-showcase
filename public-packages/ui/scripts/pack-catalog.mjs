// The catalog is generated at the repository root. npm clients still need it inside the package.
import { readFileSync, rmSync, writeFileSync } from "node:fs";
import { join, posix, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const target = join(root, "CATALOG.md");

if (process.argv.includes("--clean")) rmSync(target, { force: true });
else {
  const catalog = readFileSync(join(root, "../../UI-CATALOG.md"), "utf8");
  const local = catalog.replace(
    /\]\((?![a-z][a-z\d+.-]*:|[#/])([^)\s#]+)/gi,
    (_link, path) => `](${posix.relative("public-packages/ui", path) || "."}`,
  );
  writeFileSync(target, local);
}
