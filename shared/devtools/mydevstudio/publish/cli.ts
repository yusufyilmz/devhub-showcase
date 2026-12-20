import { Command, Option } from "commander";

import { formatError, setFailure } from "../../shared/helpers.ts";
import { type PublishOptions, runPublish } from "./publish.ts";

new Command("devtools publish")
  .description("Check local @mydevstudio archives offline, verify npm or submit a first release")
  .requiredOption("--dir <path>", "Directory containing the .tgz files and SHA512SUMS")
  .requiredOption("--version <version>", "Expected stable version, e.g. 0.1.0")
  .option("--checksums <path>", "Use a separate trusted SHA512SUMS file")
  .option("--package <names...>", "Select short package names (default: all in SHA512SUMS)")
  .option("--accepted <names...>", "Treat these packages as already submitted even on a 404")
  .option("--user <name>", "Expected npm account for --publish or --resume")
  .option("--tag <name>", "npm distribution tag", "latest")
  .addOption(
    new Option("--verify", "Check npm without uploading (exit 2 if incomplete)").conflicts([
      "publish",
      "resume",
    ]),
  )
  .addOption(
    new Option("--publish", "Submit missing packages to the public npm registry").conflicts(
      "resume",
    ),
  )
  .option("--resume", "Continue a partial upload, skipping accepted packages")
  .action(async (options: PublishOptions) => {
    process.exitCode = await runPublish(options);
  })
  .parseAsync()
  .catch((error: unknown) => {
    console.error(formatError(error));
    setFailure();
  });
