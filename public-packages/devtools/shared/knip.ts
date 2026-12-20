import { configFile } from "./configs.ts";

export function knipArgs(args: string[], root?: string) {
  return ["--config", configFile("knip.json", root), ...args];
}
