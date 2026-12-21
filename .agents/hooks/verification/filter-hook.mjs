import { accessSync, constants, readFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const verificationScripts = new Set([
  "build",
  "build:affected",
  "build:devportfolio",
  "build:devstudio",
  "build:packages",
  "build:public",
  "build:storybook",
  "build:tools",
  "build:verify",
  "check",
  "check:build",
  "check:catalogs",
  "check:docs",
  "check:exports",
  "check:links",
  "check:lint",
  "check:quick",
  "check:skills",
  "check:types",
  "check:unit",
  "lint",
  "test",
  "test:affected",
  "test:agent-authoring",
  "test:all",
  "test:apps",
  "test:changed",
  "test:cli",
  "test:coverage",
  "test:e2e",
  "test:e2e:devportfolio",
  "test:e2e:devstudio",
  "test:packages",
  "test:public",
  "test:storybook",
  "test:unit",
  "typecheck",
  "typecheck:affected",
  "verify",
  "verify:affected",
]);

function isVerification(command) {
  // Match a single foreground invocation with bare shell words and no expansions.
  if (!/^pnpm[ \t]+[A-Za-z0-9@._/:= \t-]+$/.test(command) || /[\r\n]/.test(command)) {
    return false;
  }

  const args = command
    .trim()
    .split(/[ \t]+/)
    .slice(1);
  if (args[0] === "--filter") {
    const [, packageName, ...rest] = args;
    return (
      /^[A-Za-z0-9@][A-Za-z0-9@._/-]*$/.test(packageName ?? "") &&
      ["build", "run build", "typecheck", "run typecheck"].includes(rest.join(" "))
    );
  }

  if (args[0] === "run") {
    args.shift();
  }

  const [script, ...targets] = args;
  return (
    verificationScripts.has(script) &&
    (targets.length === 0 ||
      (script.startsWith("test") && targets.every((target) => /^[./\w][\w./-]*$/.test(target))))
  );
}

function writeRewrite() {
  const event = JSON.parse(readFileSync(0, "utf8"));
  const input = event.tool_input;
  if (
    process.argv.slice(2).includes("--full") ||
    event.hook_event_name !== "PreToolUse" ||
    event.tool_name !== "Bash" ||
    !["default", "acceptEdits"].includes(event.permission_mode) ||
    !process.argv.slice(2).includes(event.cwd) ||
    input?.run_in_background ||
    input?.dangerouslyDisableSandbox ||
    typeof input?.command !== "string" ||
    !isVerification(input.command)
  ) {
    return;
  }

  const runner = fileURLToPath(new URL("./run-verification.sh", import.meta.url));
  accessSync(runner, constants.R_OK);
  const quotedRunner = `'${runner.replaceAll("'", "'\\''")}'`;

  // Keep the original invocation as a pipeline stage for Bash permission checks.
  const command = `set -o pipefail\n${input.command} 2>&1 | /bin/bash ${quotedRunner} --capture`;
  process.stdout.write(
    JSON.stringify({
      hookSpecificOutput: {
        hookEventName: "PreToolUse",
        updatedInput: { ...input, command },
      },
    }),
  );
}

try {
  writeRewrite();
} catch {
  // An unavailable filter or malformed hook input leaves the original Bash call intact.
}
