import assert from "node:assert/strict";
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, statSync } from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { after, test } from "node:test";
import { fileURLToPath } from "node:url";

const scripts = fileURLToPath(new URL(".", import.meta.url));
const runner = join(scripts, "run-verification.sh");
const hookScript = join(scripts, "filter-hook.mjs");
const temp = mkdtempSync(join(tmpdir(), "claude-verify-test-"));
const cwd = join(temp, "authorized repo");
mkdirSync(cwd);
after(() => rmSync(temp, { force: true, recursive: true }));

const env = { ...process.env, CLAUDE_VERIFY_OUTPUT: "summary", TMPDIR: temp };
const verbose = `stdout\nWARNING early\n${"chatter\n".repeat(9000)}stderr\n`;

function run(script, customEnv = env) {
  return spawnSync("/bin/bash", [runner, "--", "/bin/sh", "-c", script], {
    encoding: "utf8",
    env: customEnv,
  });
}

function hook(command, extra = {}, payload = {}, customEnv = env) {
  return spawnSync(process.execPath, [hookScript, cwd], {
    encoding: "utf8",
    env: customEnv,
    input: JSON.stringify({
      cwd,
      hook_event_name: "PreToolUse",
      permission_mode: "default",
      tool_input: { command, ...extra },
      tool_name: "Bash",
      ...payload,
    }),
  });
}

test("summary saves full interleaved output privately and keeps exact failing status", () => {
  const result = run(
    "printf 'stdout\\nWARNING early\\n'; for i in $(seq 1 9000); do echo chatter; done; echo stderr >&2; exit 42",
  );
  assert.equal(result.status, 42, result.stderr);
  assert.ok(result.stdout.length < 4500);
  assert.match(result.stdout, /WARNING early/);
  assert.match(result.stdout, /stderr/);
  const [, log] = result.stdout.match(/^Full log (.+)$/m);
  assert.equal(readFileSync(log, "utf8"), verbose);
  assert.equal(statSync(log).mode & 0o777, 0o600);
  assert.equal(statSync(resolve(log, "..")).mode & 0o777, 0o700);
});

test("capture failure falls back to original output and exit status; full mode does too", () => {
  for (const customEnv of [
    { ...env, TMPDIR: join(temp, "absent") },
    { ...env, CLAUDE_VERIFY_OUTPUT: "full" },
  ]) {
    const result = run("echo expected; exit 37", customEnv);
    assert.equal(result.status, 37, result.stderr);
    assert.equal(result.stdout, "expected\n");
  }
});

test("small output succeeds, and a signal has its shell status", () => {
  const result = run("echo expected");
  assert.equal(result.status, 0, result.stderr);
  assert.match(result.stdout, /expected/);
  assert.equal(run("kill -TERM $$").status, 143);
});

test("hook keeps original pnpm stage, metadata, approved scope, and no grant", () => {
  for (const command of [
    "pnpm test",
    "pnpm run test:unit tools/foo.test.ts",
    "pnpm build",
    "pnpm --filter my-dev-studio run build",
    "pnpm check:skills",
  ]) {
    const result = hook(command, { description: "Test", run_in_background: false, timeout: 12345 });
    assert.equal(result.status, 0, result.stderr);
    const { hookSpecificOutput: output } = JSON.parse(result.stdout);
    assert.equal(output.hookEventName, "PreToolUse");
    assert.equal(output.permissionDecision, undefined);
    assert.deepEqual(
      { ...output.updatedInput, command },
      { command, description: "Test", run_in_background: false, timeout: 12345 },
    );
    assert.ok(output.updatedInput.command.includes(`\n${command} 2>&1 | `));
  }
});

test("hook excludes compound syntax, interactive flags, unusual contexts, and opt-out", () => {
  for (const command of [
    "pnpm install",
    "pnpm test:watch",
    "pnpm test:e2e:report",
    "pnpm test --watch",
    "pnpm test -- --watch",
    "pnpm build --env-file=config",
    "pnpm build | cat",
    "pnpm build && echo done",
    "pnpm build > out",
    'pnpm test "one file"',
    "pnpm test $(pwd)",
    "pnpm test\n",
    "CI=1 pnpm test",
    "pnpm --filter '*' build",
    "pnpm --filter app test",
  ]) {
    assert.equal(hook(command).stdout, "", command);
  }
  assert.equal(hook("pnpm test", { run_in_background: true }).stdout, "");
  assert.equal(hook("pnpm test", { dangerouslyDisableSandbox: true }).stdout, "");
  assert.equal(hook("pnpm test", {}, { permission_mode: "plan" }).stdout, "");
  assert.equal(hook("pnpm test", {}, { cwd: temp }).stdout, "");
  assert.equal(hook("pnpm test", {}, {}, { ...env, CLAUDE_VERIFY_OUTPUT: "full" }).stdout, "");
  const malformed = spawnSync(process.execPath, [hookScript, cwd], {
    encoding: "utf8",
    input: "bad",
  });
  assert.equal(malformed.status, 0);
  assert.equal(malformed.stdout, "");
});
