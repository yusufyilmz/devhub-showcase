import { Command } from "commander";

import { formatError } from "../shared/helpers.ts";
import { repoRoot } from "../shared/repository.ts";
import { checkEffects } from "./ui-effects/check.ts";

new Command("check-ui-effects")
  .description("Compare UI declarations with saved Figma and component effects")
  .option("--root <directory>", "Project root", repoRoot)
  .option("--figma-script", "Print the read-only Figma export script")
  .option("--design-library", "Limit the export to the Design Library page")
  .action(({ root, figmaScript, designLibrary }, command: Command) => {
    try {
      checkEffects(root, figmaScript, designLibrary);
    } catch (error) {
      command.error(formatError(error));
    }
  })
  .parse();
