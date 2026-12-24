import path from "node:path";

import { Command } from "commander";

import { runSkills } from "../../checks/check-skills.ts";
import { formatError, setFailure } from "../../shared/helpers.ts";
import { logError } from "../../shared/logger/log.ts";
import { installSkills } from "./install.ts";
import { scaffoldSkill } from "./scaffold.ts";
import { symlinkSkills } from "./symlink.ts";

const program = new Command("devtools skills").description(
  "Install, scaffold, validate, and link repository skills in .agents/skills",
);

program
  .command("install")
  .description("Copy the named shared MyStudio skills into .agents/skills")
  .argument("[names...]", "Skills to install. Leave out to see the available names")
  .option("--root <path>", "Repository root", process.cwd())
  .option("--dry-run", "Print files without writing them")
  .option("--force", "Replace shared files that differ. Never replaces references/host.md")
  .action((names: string[], options: { dryRun?: boolean; force?: boolean; root: string }) => {
    try {
      if (installSkills(path.resolve(options.root), names, options) !== 0) setFailure();
    } catch (error) {
      logError(formatError(error));
      setFailure();
    }
  });

program
  .command("symlink")
  .description("Link .cursor/skills and .claude/skills to .agents/skills")
  .option("--root <path>", "Repository root", process.cwd())
  .option("--dry-run", "Print links without creating them")
  .action((options: { dryRun?: boolean; root: string }) => {
    try {
      const code = symlinkSkills(path.resolve(options.root), options.dryRun ?? false);
      if (code !== 0) setFailure();
    } catch (error) {
      logError(formatError(error));
      setFailure();
    }
  });

program
  .command("validate")
  .description("Check skill metadata, resources and local links")
  .allowUnknownOption()
  .allowExcessArguments()
  .helpOption(false)
  .action(async (_, command: Command) => {
    process.exitCode = await runSkills(command.args);
  });

program
  .command("scaffold")
  .description("Create a draft skill with SKILL.md, workflows/, and references/")
  .argument("<name>", "Kebab-case skill name")
  .option("-d, --description <text>", "Skill description")
  .option("--root <path>", "Repository root", process.cwd())
  .option("--dry-run", "Print files without writing them")
  .action((name: string, options: { description?: string; dryRun?: boolean; root: string }) => {
    try {
      const code = scaffoldSkill(
        path.resolve(options.root),
        name,
        options.description,
        options.dryRun ?? false,
      );
      if (code !== 0) setFailure();
    } catch (error) {
      logError(formatError(error));
      setFailure();
    }
  });

await program.parseAsync();
