import { resolve } from "node:path";

import { Command } from "commander";

import { formatError, setFailure } from "../../shared/helpers.ts";
import { createConsoleUI } from "../../shared/logger/console-ui.ts";
import { repoRoot } from "../../shared/repository.ts";
import { checkExports } from "./check.ts";

const log = createConsoleUI("exports");
const program = new Command("check-exports")
  .description("Check package export keys, files, wildcard targets and public paths")
  .option("--root <directory>", "Workspace root", repoRoot)
  .action(async ({ root }: { root: string }) => {
    let count = 0;
    for (const { name, errors } of await checkExports(resolve(root))) {
      if (!errors.length) log.success(name);
      for (const error of errors) log.error(error);
      count += errors.length;
    }
    if (count) {
      log.error(`${count} package export ${count === 1 ? "error" : "errors"}`);
      setFailure();
    }
  });

if (import.meta.main) {
  try {
    await program.parseAsync();
  } catch (error) {
    log.error(formatError(error));
    setFailure();
  }
}
