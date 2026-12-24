import { Command } from "commander";

import { generateDesign } from "../generators/design/generate.ts";
import { formatError } from "../shared/helpers.ts";
import { repoRoot } from "../shared/repository/repository.ts";

await new Command("devtools check design")
  .description("Check the DESIGN.md value blocks without writing files")
  .option("--root <directory>", "Project root", repoRoot)
  .action(async ({ root }) => {
    try {
      if ((await generateDesign({ check: true, root })).changed) {
        console.error("DESIGN.md values are out of date. Run pnpm generate:design-md.");
        process.exitCode = 1;
      } else console.info("DESIGN.md is up to date");
    } catch (error) {
      console.error(formatError(error));
      process.exitCode = 2;
    }
  })
  .parseAsync();
