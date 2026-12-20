import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";
import { dirname, resolve } from "node:path";

import { Command } from "commander";

import { configFile } from "../shared/configs.ts";
import { repoRoot } from "../shared/repository.ts";
import { runTool } from "./run.ts";

const CSS_IMPORT = /^\s*import\s+(?:[^"'\n]*?\sfrom\s+)?["'](\.{1,2}\/[^"']+\.css)["']/gm;

/** TypeScript and the bundler-free tools accept any `*.css` import, so only the build notices a missing file. */
function missingCssImports(paths: string[]) {
  const files = execFileSync("git", ["ls-files", "--", ...paths], {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 64 * 1024 * 1024,
  })
    .split("\n")
    .filter(
      (file) => /\.(?:ts|tsx|mts|js|jsx|mjs)$/.test(file) && existsSync(resolve(repoRoot, file)),
    );
  const missing: string[] = [];
  for (const file of files) {
    const source = readFileSync(resolve(repoRoot, file), "utf8");
    for (const [, specifier] of source.matchAll(CSS_IMPORT)) {
      if (!existsSync(resolve(repoRoot, dirname(file), specifier as string)))
        missing.push(`${file} imports missing ${specifier}`);
    }
  }
  return missing;
}

new Command("check-imports")
  .description("Check dependency boundaries with dependency-cruiser")
  .option("--config <file>", "Dependency rules", configFile(".dependency-cruiser.cjs"))
  .option("--output-type <format>", "Output format", "err")
  .argument("[paths...]", "Directories to check", ["apps", "packages", "tools"])
  .action((paths: string[], options: { config: string; outputType: string }) => {
    const status = runTool("depcruise", [
      "--config",
      options.config,
      "--output-type",
      options.outputType,
      ...paths,
    ]);
    const missing = missingCssImports(paths);
    for (const line of missing) console.error(`error missing-css-import: ${line}`);
    process.exitCode = status || (missing.length ? 1 : 0);
  })
  .parse();
