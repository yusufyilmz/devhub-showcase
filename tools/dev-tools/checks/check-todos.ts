import { Command } from "commander";

import { runHealthCheck } from "../health/result.ts";
import { sourceCheck } from "../health/source.ts";

if (import.meta.main) {
  new Command("check-todos")
    .description("Find TODO and FIXME comment markers")
    .action(() => runHealthCheck("todos", () => sourceCheck("todos")))
    .parse();
}
