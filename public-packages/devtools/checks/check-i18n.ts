import { Command } from "commander";

import { runTool } from "../shared/cli/run.ts";
import { settings } from "../shared/settings.ts";

const program = new Command("devtools check i18n")
  .description("Run translation checks with Vitest")
  .option("--project <workspace>", "Vitest project name")
  .argument("[files...]", "Translation test files")
  .action((files: string[], { project }) => {
    const defaults = !files.length && !project ? settings.i18n : undefined;
    const tests = defaults?.files ?? files;
    const workspace = defaults?.project ?? project;
    if (!tests.length && !workspace)
      program.error("Specify translation test files, --project or i18n in repo-cli.json.");
    process.exitCode = runTool("vitest", [
      "run",
      ...(workspace ? ["--project", workspace] : []),
      ...tests,
    ]);
  });

program.parse();
