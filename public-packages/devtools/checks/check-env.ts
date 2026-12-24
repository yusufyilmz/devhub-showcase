import { readFileSync } from "node:fs";

import { Command } from "commander";

import { settings } from "../shared/settings.ts";
import { resultsDirOption } from "./health/options.ts";
import { result, runHealthCheck } from "./health/result.ts";

export function environment(schema: string, example: string) {
  const keys = new Set(
    Array.from(schema.matchAll(/^\s*([A-Z][A-Z_0-9]+):/gm), (match) => match[1]!),
  );
  const documented = new Set(
    Array.from(
      example.matchAll(/^[ \t]*#?[ \t]*(?:export )?([A-Z][A-Z_0-9]+)\s*=/gm),
      (match) => match[1],
    ),
  );
  const issues: string[] = [];
  for (const key of keys) {
    if (["CI", "VERCEL_ENV", "NODE_ENV"].includes(key)) continue;
    if (!documented.has(key)) issues.push(`Undocumented ${key}`);
    if (key.startsWith("NEXT_PUBLIC_") && !schema.includes(`${key}: process.env.${key},`))
      issues.push(`Missing runtime binding for ${key}`);
  }
  return result(
    "env",
    issues,
    `${keys.size} schema keys compared with environment examples and public bindings.`,
  );
}

export function checkEnvironment() {
  const { schemas, examples } = settings.health ?? {};
  if (!schemas?.length || !examples?.length)
    return {
      ...result("env", [], "No environment schemas or examples configured."),
      status: "skipped" as const,
    };
  const read = (file: string) => readFileSync(file, "utf8");
  return environment(schemas.map(read).join("\n"), examples.map(read).join("\n"));
}

if (import.meta.main) {
  new Command("devtools check env")
    .addOption(resultsDirOption())
    .description("Compare environment schema keys with examples and public bindings")
    .action(({ resultsDir }) => runHealthCheck("env", checkEnvironment, resultsDir))
    .parse();
}
