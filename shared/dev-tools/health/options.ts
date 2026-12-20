import { resolve } from "node:path";

import { Option } from "commander";

// Turbo forwards command arguments only to named tasks. Dependencies inherit the run directory.
export function resultsDirOption() {
  return new Option("--results-dir <directory>", "Collect results for a shared health run")
    .env("HEALTH_RESULTS_DIR")
    .argParser((value) => (value ? resolve(value) : undefined));
}
