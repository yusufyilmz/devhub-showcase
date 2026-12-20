import { Command } from "commander";

import { runScript } from "../shared/run.ts";

new Command("check-build")
  .description("Build all workspaces, optionally including Storybook")
  .option("--storybook", "Include the Storybook build")
  .action(({ storybook }) => {
    process.exitCode = runScript(storybook ? "build:verify" : "build");
  })
  .parse();
