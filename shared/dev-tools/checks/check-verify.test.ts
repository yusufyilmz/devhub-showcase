import { spawnSync } from "node:child_process";
import { chmodSync, mkdtempSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { delimiter, join } from "node:path";

import { describe, expect, it } from "vitest";

describe("verify command", () => {
  it("uses the Turbo group from the start on every call and returns failures", ({
    onTestFinished,
  }) => {
    const directory = mkdtempSync(join(tmpdir(), "verify-test-"));
    onTestFinished(() => rmSync(directory, { force: true, recursive: true }));
    const command = join(directory, "pnpm");
    writeFileSync(command, '#!/bin/sh\necho "$@"\nexit "$CODE"\n');
    chmodSync(command, 0o755);
    const run = (args: string[], code = 0) =>
      spawnSync(process.execPath, [join(import.meta.dirname, "check-verify.ts"), ...args], {
        encoding: "utf8",
        env: { ...process.env, CODE: String(code), PATH: directory + delimiter + process.env.PATH },
      });
    const first = run([], 2);
    expect(first.status).toBe(2);
    expect(first.stdout.trim()).toBe("exec turbo run //#verify:tasks --env-mode=loose");
    expect(run(["--", "--fresh"])).toMatchObject({ status: 0, stdout: first.stdout });
    const full = "exec turbo run //#verify:full:tasks --env-mode=loose\n";
    const audit = "exec turbo run //#audit:quality:tasks --env-mode=loose\n";
    expect(run(["--full"], 2)).toMatchObject({ status: 2, stdout: full });
    expect(run(["--full"])).toMatchObject({ status: 0, stdout: full + audit });
    writeFileSync(
      command,
      '#!/bin/sh\necho "$@"\nif [ "$4" = "//#audit:quality:tasks" ]; then exit 3; fi\n',
    );
    expect(run(["--full"])).toMatchObject({ status: 3, stdout: full + audit });
    const turbo = join(directory, "turbo");
    writeFileSync(
      turbo,
      `#!/bin/sh
[ "$*" = "run $2 --dry=json" ] || exit 1
echo '{"tasks":[{"taskId":"'"$2"'","command":"example","dependencies":[]}]}'
`,
    );
    chmodSync(turbo, 0o755);
    expect(run(["--list"]).stdout.trim()).toBe("verify:tasks  example");
    expect(run(["--full", "--list"])).toMatchObject({
      status: 0,
      stdout: "verify:full:tasks  example\naudit:quality:tasks  example\n",
    });
    expect(run(["--resume"])).toMatchObject({ status: 1, stdout: "" });
  });
});
