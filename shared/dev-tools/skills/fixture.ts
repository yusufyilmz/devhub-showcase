import { spawnSync } from "node:child_process";
import fs from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

export function project() {
  const root = fs.mkdtempSync(join(tmpdir(), "skill project "));
  function write(file: string, value: string) {
    const target = join(root, file);
    fs.mkdirSync(dirname(target), { recursive: true });
    fs.writeFileSync(target, value);
    return target;
  }
  function entry(
    name = "example",
    body = "# Example\n",
    header = `name: ${name}\ndescription: When checking example fixtures.`,
  ) {
    return write(`.agents/skills/${name}/SKILL.md`, `---\n${header}\n---\n${body}`);
  }
  function run(script: string, ...args: string[]) {
    return spawnSync(process.execPath, [fileURLToPath(new URL(script, import.meta.url)), ...args], {
      cwd: root,
      encoding: "utf8",
    });
  }
  return {
    cleanup: () => fs.rmSync(root, { force: true, recursive: true }),
    entry,
    root,
    run,
    write,
  };
}
