import { execFileSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { join } from "node:path";

import { Command } from "commander";

import { repoRoot } from "../../shared/repository.ts";
import { runTool } from "../run.ts";

const program = new Command("check-docs")
  .description("Check agent instructions, Markdown formatting and lint rules")
  .action(() => {
    process.exitCode = runTool("turbo", ["run", "//#check:docs:tasks", "--env-mode=loose"]);
  });

program
  .command("lint")
  .description("Lint Markdown and MDX files with markdownlint-cli2")
  .option("--fix", "Apply automatic fixes")
  .option("--no-globs", "Use only the supplied literal file paths")
  .option(
    "--config <file>",
    "Markdown lint rules",
    join(import.meta.dirname, ".markdownlint-cli2.jsonc"),
  )
  .argument("[paths...]", "Files or globs to lint")
  .action((paths: string[], options: { config: string; fix?: boolean; globs: boolean }) => {
    const args = ["--config", options.config];
    if (options.fix) args.push("--fix");
    if (options.globs) args.push(...(paths.length ? paths : ["**/*.{md,mdx}"]));
    else {
      if (!paths.length) program.error("--no-globs requires at least one file");
      args.push("--no-globs", ...paths.map((path) => `:${path}`));
    }
    process.exitCode = runTool("markdownlint-cli2", args);
  });

program
  .command("format")
  .description("Check the formatting of tracked Markdown files with Biome")
  .option("--write", "Write formatted Markdown files")
  .action(({ write }: { write?: boolean }) => {
    const tracked = execFileSync("git", ["ls-files", "-z", "--", "*.md"], {
      cwd: repoRoot,
      encoding: "utf8",
    });
    const files = tracked
      .split("\0")
      .filter(
        (file) => file && lstatSync(join(repoRoot, file), { throwIfNoEntry: false })?.isFile(),
      );
    const args = ["format", "--no-errors-on-unmatched"];
    if (write) args.push("--write");
    for (let i = 0; i < files.length; i += 100) {
      const paths = files.slice(i, i + 100).map((file) => `./${file}`);
      const code = runTool("biome", [...args, ...paths]);
      if (code) process.exitCode = code;
    }
  });

program.parse();
