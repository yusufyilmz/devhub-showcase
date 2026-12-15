import { cpSync, mkdtempSync, readdirSync, renameSync, rmSync, unlinkSync } from "node:fs";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const appDir = fileURLToPath(new URL("../", import.meta.url));
const publicDir = join(appDir, "public");
const scratchDir = mkdtempSync(join(appDir, ".vercel-assets-"));

try {
  for (const entry of readdirSync(publicDir, { recursive: true, withFileTypes: true })) {
    if (!entry.isSymbolicLink()) continue;

    // Vercel can copy the same link twice while assembling its static output.
    const asset = join(entry.parentPath, entry.name);
    const copy = join(scratchDir, entry.name);
    cpSync(asset, copy, { dereference: true, recursive: true });
    unlinkSync(asset);
    renameSync(copy, asset);
  }
} finally {
  rmSync(scratchDir, { force: true, recursive: true });
}
