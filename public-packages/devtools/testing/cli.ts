import { Command } from "commander";

import { logError } from "../shared/logger/index.ts";
import { runViMockToImport } from "./mocks/convert-mock-paths.ts";

/**
 * `transform-mocks` — convert string mocks to typed import() mocks
 */
export function makeTransformViMockCommand(): Command {
  return new Command("transform-mocks")
    .description('Convert `vi.mock("specifier", ...)` calls to `vi.mock(import("specifier"), ...)`')
    .argument("[paths...]", "Target paths to scan (default: packages/ and apps/, or project root)")
    .option("-w, --write", "Write updated files (default is dry-run)", false)
    .option("-s, --skip <specifiers...>", "Specifier substring(s) to skip ", [])
    .action(async (paths: string[], options: { write?: boolean; skip?: string[] }) => {
      try {
        const result = runViMockToImport(paths, options);

        if (typeof result === "number") {
          process.exitCode = result;
        }
      } catch (error) {
        const message = error instanceof Error ? (error.stack ?? error.message) : String(error);
        logError(message);

        process.exitCode = 1;
      }
    });
}

const program = new Command("devtools testing")
  .description("Convert mocks to import paths")
  .addCommand(makeTransformViMockCommand())
  .configureHelp({
    sortSubcommands: true,
  });

if (import.meta.main) program.parse();
