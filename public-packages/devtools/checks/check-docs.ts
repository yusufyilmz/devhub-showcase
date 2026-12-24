import { execFileSync } from "node:child_process";
import { lstatSync } from "node:fs";
import { join } from "node:path";

import { Command } from "commander";

import { affectedDocs, baseOption } from "../repository/pr/affected.ts";
import { runTool } from "../shared/cli/run.ts";
import { configFile } from "../shared/configs.ts";
import { repoRoot } from "../shared/repository/repository.ts";

type LintOptions = {
  affected?: boolean;
  base?: string;
  config: string;
  fix?: boolean;
  globs: boolean;
};

const program = new Command("devtools check docs")
  .description("Check agent instructions, Markdown formatting and lint rules")
  .action(() => {
    process.exitCode = runTool("turbo", ["run", "//#check:docs:tasks", "--env-mode=loose"]);
  });

program
  .command("lint")
  .description("Lint Markdown and MDX files with markdownlint-cli2")
  .option("--fix", "Apply automatic fixes")
  .addOption(baseOption())
  .option("--affected", "Lint only changed files, or all files if the lint rules changed")
  .option("--no-globs", "Use only the supplied literal file paths")
  .option("--config <file>", "Markdown lint rules", configFile(".markdownlint-cli2.jsonc"))
  .argument("[paths...]", "Files or globs to lint")
  .action((files: string[], options: LintOptions) => {
    if (options.affected && files.length) program.error("--affected selects the files itself");
    const changed = options.affected ? affectedDocs(options.base) : undefined;
    if (changed?.length === 0) {
      console.info("No Markdown changes");
      return;
    }
    const paths = changed ?? files;
    const args = ["--config", options.config];
    if (options.fix) args.push("--fix");
    if (options.globs && !changed) args.push(...(paths.length ? paths : ["**/*.{md,mdx}"]));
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
