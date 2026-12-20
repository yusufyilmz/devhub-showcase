import { Command, Option } from "commander";

import { formatError, setFailure } from "../../shared/helpers.ts";
import { forcePublish } from "./force.ts";
import { type PublishOptions, runPublish } from "./publish.ts";

new Command("devtools publish")
  .description("Publish a local Changesets release or check an existing archive")
  .addOption(
    new Option(
      "--force",
      "Build and publish only missing public versions without running tests",
    ).conflicts([
      "dir",
      "version",
      "checksums",
      "package",
      "accepted",
      "user",
      "tag",
      "verify",
      "publish",
      "resume",
    ]),
  )
  .addOption(
    new Option("--dry-run", "Preview --force without modifying the checkout or npm").conflicts(
      "push",
    ),
  )
  .option("--push", "Push the commit and tags after --force succeeds")
  .option("--dir <path>", "Directory containing the .tgz files and SHA512SUMS")
  .option("--version <version>", "Expected stable version, e.g. 0.1.0")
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
  .action(
    async (options: PublishOptions & { force?: boolean; dryRun?: boolean; push?: boolean }) => {
      if (options.force) return forcePublish(options);
      if (options.dryRun || options.push) throw new Error("--dry-run and --push require --force");
      if (!options.dir || !options.version)
        throw new Error("Specify --dir and --version, or use --force");
      process.exitCode = await runPublish(options);
    },
  )
  .parseAsync()
  .catch((error: unknown) => {
    console.error(formatError(error));
    setFailure();
  });
