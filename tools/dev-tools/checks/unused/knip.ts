import { join } from "node:path";

export function knipArgs(args: string[]) {
  return ["exec", "knip", "--config", join(import.meta.dirname, "knip.json"), ...args];
}
