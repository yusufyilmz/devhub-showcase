import { Command } from "commander";

import { resultsDirOption } from "./health/options.ts";
import { runSourceCheck } from "./health/source.ts";

if (import.meta.main) {
  new Command("devtools check todos")
    .addOption(resultsDirOption())
    .description("Find TODO and FIXME comment markers")
    .action(({ resultsDir }) => runSourceCheck("todos", resultsDir))
    .parse();
}
