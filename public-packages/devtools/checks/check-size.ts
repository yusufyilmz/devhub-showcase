import { Command } from "commander";

import { bundle, projectBuild } from "./health/bundle.ts";
import { resultsDirOption } from "./health/options.ts";
import { previousBundle } from "./health/report.ts";
import { runHealthCheck } from "./health/result.ts";
import { runSourceCheck } from "./health/source.ts";

if (import.meta.main) {
  new Command("devtools check size")
    .addOption(resultsDirOption())
    .description("Check source file sizes and client bundle growth. Run both by default.")
    .option("--files", "Report source files over 500 lines")
    .option("--bundle", "Compare client asset sizes with the previous build")
    .action(({ files, bundle: assets, resultsDir }) => {
      if (files || !assets) runSourceCheck("file-size", resultsDir);
      if (assets || !files)
        runHealthCheck("bundle-size", () => bundle(projectBuild(), previousBundle()), resultsDir);
    })
    .parse();
}
