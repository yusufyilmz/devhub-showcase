import path from "node:path";

import { Command, Option } from "commander";

import { affectedLinks, baseOption } from "../repository/pr/affected.ts";
import { formatError, setFailure } from "../shared/helpers.ts";
import { logError } from "../shared/logger/log.ts";
import { repoRoot } from "../shared/repository/repository.ts";
import { reportLinks } from "./links/check.ts";

interface CheckLinksCommandOptions {
  affected?: boolean;
  base?: string;
  dryRun?: boolean;
  external?: boolean;
  fix?: boolean;
  paths?: string[];
  root?: string;
}

const program = new Command("devtools check links")
  .description("Validate Markdown links. --fix repairs unambiguous missing local documents")
  .option("--root <path>", "Project root", process.cwd())
  .option("--paths <paths...>", "Files, directories, or globs to check within --root")
  .addOption(
    new Option(
      "--affected",
      "Check changed guides and guides that link to changed files",
    ).conflicts(["paths", "root"]),
  )
  .addOption(baseOption())
  .option("--no-external", "Check local links only")
  .option("--fix", "Repair unambiguous missing local Markdown links")
  .option("--dry-run", "Preview repairs without writing (requires --fix)")
  .action(async (options: CheckLinksCommandOptions) => {
    try {
      const affected = options.affected ? affectedLinks(options.base) : undefined;
      if (affected?.length === 0) {
        console.info("No guides to check");
        return;
      }
      const code = await reportLinks({
        dryRun: options.dryRun,
        external: options.external !== false,
        fix: options.fix,
        paths: affected?.map((file) => `./${file}`) ?? options.paths,
        root: options.affected ? repoRoot : path.resolve(options.root ?? process.cwd()),
      });
      if (code !== 0) setFailure();
    } catch (error) {
      logError(formatError(error));
      setFailure();
    }
  });

await program.parseAsync();
