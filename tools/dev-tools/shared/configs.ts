import { existsSync } from "node:fs";
import { join } from "node:path";

// Shared tool settings live in tools/configs. A packed install copies them to dist/configs.
const repository = join(import.meta.dirname, "../../configs");
const packed = join(import.meta.dirname, "../configs");

export const configsDir = existsSync(repository) || !existsSync(packed) ? repository : packed;

export function configFile(...segments: string[]) {
  return join(configsDir, ...segments);
}
