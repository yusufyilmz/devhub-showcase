import { Command } from "commander";

import { bundle, projectBuild } from "../health/bundle.ts";
import { previousBundle } from "../health/report.ts";
import { runHealthCheck } from "../health/result.ts";
import { sourceCheck } from "../health/source.ts";

if (import.meta.main) {
  new Command("check-size")
    .description("Check source file sizes and client bundle growth. Run both by default.")
    .option("--files", "Report source files over 500 lines")
    .option("--bundle", "Compare client asset sizes with the previous build")
    .action(({ files, bundle: assets }: { files?: boolean; bundle?: boolean }) => {
      if (files || !assets) runHealthCheck("file-size", () => sourceCheck("file-size"));
      if (assets || !files)
        runHealthCheck("bundle-size", () => bundle(projectBuild(), previousBundle()));
    })
    .parse();
}
