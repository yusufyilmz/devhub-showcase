import { Command } from "commander";

import { formatError, setFailure } from "../shared/helpers.ts";
import { main as changes } from "./changes.ts";
import { playwrightSummary } from "./playwright-summary.ts";
import { visualReport } from "./visual-report.ts";

const changesCommand = new Command("changes")
  .description("Decide whether an app is affected by a change")
  .argument("[args...]")
  .allowUnknownOption()
  .helpOption(false)
  .action((args: string[]) => changes(args));

new Command("devtools ci")
  .description("Create reports from Playwright results and select changed apps")
  .addCommand(changesCommand)
  .addCommand(playwrightSummary)
  .addCommand(visualReport)
  .parseAsync()
  .catch((error: unknown) => {
    const message =
      error instanceof SyntaxError ? "Invalid Playwright JSON report." : formatError(error);
    console.error(message);
    setFailure();
  });
