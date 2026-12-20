import { Command } from "commander";

import { unused } from "../health/dependencies.ts";
import { resultsDirOption } from "../health/options.ts";
import { runHealthCheck } from "../health/result.ts";
import { runSourceCheck } from "../health/source.ts";
import { checkDocs } from "../links/unused-docs.ts";
import { knipArgs } from "../shared/knip.ts";
import { repoRoot } from "../shared/repository.ts";
import { runTool } from "../shared/run.ts";

const program = new Command("check-unused")
  .description(
    "Check unused code, dependencies, files, docs and CSS. Combine flags to narrow the scan.",
  )
  .option("--files", "Find unused source files")
  .option("--code", "Find unused exports including package entry points")
  .option("--deps", "Check dependencies")
  .option("--namespaces", "Find unused namespace exports and types")
  .option("--docs", "Find Markdown documents without inbound links")
  .option("--css", "Find unused CSS classes and variables")
  .option("--root <directory>", "Project root", repoRoot)
  .enablePositionalOptions()
  .addOption(resultsDirOption())
  .allowUnknownOption()
  .argument("[args...]", "Additional Knip options")
  .action((args: string[], { code, deps, files, namespaces, docs, css, root, resultsDir }) => {
    process.chdir(root);
    const all = !(code || deps || files || namespaces || docs || css);
    const flags = [
      ...(all ? ["--max-show-issues", "5"] : []),
      ...(code ? ["--exports", "--include-entry-exports"] : []),
      ...(deps ? ["--dependencies"] : []),
      ...(files ? ["--files"] : []),
      ...(namespaces ? ["--include", "nsExports,nsTypes"] : []),
    ];
    if (flags.length) {
      const command = knipArgs([...flags, ...args], process.cwd());
      if (resultsDir && (code || deps)) {
        const name = code ? "code" : "deps";
        runHealthCheck(`unused:${name}`, () => unused(name, command), resultsDir);
      } else {
        process.exitCode = runTool("knip", command, process.cwd());
      }
    } else if (args.length) {
      program.error("Knip options require a code, dependency or file scan.");
    }
    if (all || docs) checkDocs(process.cwd());
    if (all || css) runSourceCheck("css", resultsDir);
  });

program
  .command("raw")
  .description("Pass options directly to Knip using the bundled configuration")
  .allowUnknownOption()
  .argument("[args...]")
  .action((args: string[]) => {
    process.exitCode = runTool("knip", knipArgs(args));
  });

program.parse();
