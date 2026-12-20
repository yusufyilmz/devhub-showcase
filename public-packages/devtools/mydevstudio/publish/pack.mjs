import { renameSync } from "node:fs";
import { dirname, join, resolve } from "node:path";

import { packCandidate } from "../../pack/candidate.mjs";

// pnpm pack runs the selected package's prepack build. Use CI's archive format
// without installing a temporary consumer or running the test suite.
const [name, version, output] = process.argv.slice(2);
const match = /^@mydevstudio\/(devtools|services|ui)$/.exec(name);
if (!match) throw new Error("Expected a public workspace package");
const folder = resolve(import.meta.dirname, "../../..", match[1]);
const dir = dirname(output);
console.log(`Building ${name}@${version}…`);
const manifest = packCandidate(folder, dir);
if (manifest.name !== name || manifest.version !== version) {
  throw new Error(`The archive does not match the publish plan for ${name}@${version}`);
}
renameSync(join(dir, "package.tgz"), output);
