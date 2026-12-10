import { parseArgs } from "node:util";

/** Full local verification. Turbo owns task caching; this runner never skips a step. */
export const CHECK_ALL_STEPS = [
  "check:ci",
  "check:secrets",
  "test",
  "build",
  "build:storybook",
] as const;

type CheckAllLog = {
  error: (message: string) => void;
  start: (message: string) => void;
  success: (message: string) => void;
};

type RunCheckAllInput = {
  log?: CheckAllLog;
  run: (script: string) => number;
  steps: readonly string[];
};

/** Accept the old --fresh option as a no-op for existing callers. */
export function validateVerifyArgs(argv: readonly string[]): void {
  parseArgs({
    args: argv.filter((arg) => arg !== "--"),
    options: { fresh: { type: "boolean" } },
    strict: true,
  });
}

export function runCheckAll(input: RunCheckAllInput): number {
  const total = input.steps.length;
  for (const [index, script] of input.steps.entries()) {
    input.log?.start(`${index + 1}/${total} ${script}`);
    const code = input.run(script);
    if (code !== 0) {
      input.log?.error(
        `${script} failed with exit ${code}. Rerun pnpm verify to recheck every step.`,
      );
      return code;
    }
    input.log?.success(`${script} passed`);
  }

  input.log?.success(`All ${total} verification steps passed.`);
  return 0;
}
