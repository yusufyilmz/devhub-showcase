import { execFileSync } from "node:child_process";

import { Command } from "commander";

import { resultsDirOption } from "./health/options.ts";
import { result, runHealthCheck } from "./health/result.ts";

export function licenses(groups: Record<string, { name: string }[]>) {
  const common = new Set([
    "MIT",
    "ISC",
    "BSD-2-Clause",
    "BSD-3-Clause",
    "Apache-2.0",
    "0BSD",
    "MIT-0",
    "Unlicense",
  ]);
  const issues = Object.entries(groups).flatMap(([license, packages]) =>
    common.has(license) ? [] : packages.map((pkg) => `${pkg.name} (${license})`),
  );
  return result(
    "licenses",
    issues.sort(),
    "Review licenses outside the common permissive list, including unknown and mixed licenses.",
  );
}

export function checkLicenses() {
  const json = execFileSync("pnpm", ["-r", "licenses", "list", "--json"], {
    encoding: "utf8",
    maxBuffer: 32 * 1024 * 1024,
  });
  return licenses(JSON.parse(json));
}

if (import.meta.main) {
  new Command("devtools check licenses")
    .addOption(resultsDirOption())
    .description("Find licenses outside the common permissive list")
    .action(({ resultsDir }) => runHealthCheck("licenses", checkLicenses, resultsDir))
    .parse();
}
