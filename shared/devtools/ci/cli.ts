import { Command } from "commander";

import { formatError, setFailure } from "../shared/helpers.ts";
import { playwrightSummary } from "./playwright-summary.ts";
import { visualReport } from "./visual-report.ts";

new Command("ci")
  .description("Create reports from existing Playwright results")
  .addCommand(playwrightSummary)
  .addCommand(visualReport)
  .parseAsync()
  .catch((error: unknown) => {
    const message =
      error instanceof SyntaxError ? "Invalid Playwright JSON report." : formatError(error);
    console.error(message);
    setFailure();
  });
