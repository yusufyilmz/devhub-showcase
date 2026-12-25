import { mkdtempSync, realpathSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";

import { describe, expect, it, onTestFinished } from "vitest";

import { runCli } from "./run-cli.ts";

function script(source: string) {
  const root = realpathSync(mkdtempSync(join(tmpdir(), "run-cli-")));
  onTestFinished(() => rmSync(root, { force: true, recursive: true }));
  const file = join(root, "cli.mjs");
  writeFileSync(file, source);
  return { file, root };
}

describe("runCli", () => {
  it("captures arguments, folder, both streams and the exit code", async () => {
    const { file, root } = script(`
      process.stdout.write(process.argv.slice(2).join(","));
      console.log("", process.cwd());
      console.error("careful %s", "now");
      process.exitCode = 3;
    `);
    const before = { argv: process.argv, cwd: process.cwd(), exitCode: process.exitCode };
    expect(await runCli(file, ["a", "--b"], { cwd: root })).toEqual({
      status: 3,
      stderr: "careful now\n",
      stdout: `a,--b ${root}\n`,
    });
    expect({ argv: process.argv, cwd: process.cwd(), exitCode: process.exitCode }).toEqual(before);
  });

  it("runs the script again on every call and starts from a clean exit code", async () => {
    const { file } = script('if (process.argv[2]) process.exitCode = 1; console.log("ran");');
    expect(await runCli(file, ["fail"])).toMatchObject({ status: 1, stdout: "ran\n" });
    expect(await runCli(file)).toMatchObject({ status: 0, stdout: "ran\n" });
  });

  it("stops at process.exit and reports an uncaught error as exit 1", async () => {
    const exit = script('process.exit(4); console.log("unreachable");');
    expect(await runCli(exit.file)).toEqual({ status: 4, stderr: "", stdout: "" });
    const crash = script('throw new Error("broken");');
    const result = await runCli(crash.file);
    expect(result.status).toBe(1);
    expect(result.stderr).toContain("broken");
  });
});
