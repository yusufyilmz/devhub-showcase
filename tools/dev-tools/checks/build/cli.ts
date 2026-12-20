import { Command } from "commander";

import { run } from "../run.ts";

new Command("check-build")
  .description("Build all workspaces, optionally including Storybook")
  .option("--storybook", "Include the Storybook build")
  .action(({ storybook }) => {
    process.exitCode = run("pnpm", ["run", storybook ? "build:verify" : "build"]);
  })
  .parse();
