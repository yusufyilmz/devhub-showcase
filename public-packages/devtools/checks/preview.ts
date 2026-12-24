import { execFileSync } from "node:child_process";

import { repoRoot } from "../shared/repository/repository.ts";

type Task = { taskId: string; command: string; dependencies: string[] };

// Ask Turbo for the resolved graph. Show each executable task once, after its prerequisites.
export function preview(group: string) {
  const output = execFileSync("turbo", ["run", group, "--dry=json"], {
    cwd: repoRoot,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
    stdio: ["ignore", "pipe", "inherit"],
  });
  const { tasks }: { tasks: Task[] } = JSON.parse(output);
  const pending = new Map(tasks.map((task) => [task.taskId, task]));
  function print(id: string) {
    const task = pending.get(id);
    if (!task) return;
    pending.delete(id);
    task.dependencies.forEach(print);
    if (task.command !== "<NONEXISTENT>")
      console.info(`${id.replace(/^\/\/#/, "")}  ${task.command}`);
  }
  print(group);
}
