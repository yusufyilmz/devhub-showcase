import { configFile } from "./configs.ts";

export function knipArgs(args: string[]) {
  return ["exec", "knip", "--config", configFile("knip.json"), ...args];
}
