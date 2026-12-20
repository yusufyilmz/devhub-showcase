import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";

const sharedFiles = new Set([
  "package.json",
  "pnpm-lock.yaml",
  "pnpm-workspace.yaml",
  "turbo.json",
  "biome.json",
  ".npmrc",
  ".node-version",
  ".nvmrc",
  ".vercelignore",
  ".env.development",
]);
export function classifyChanges(paths: readonly string[]) {
  let studio = false;
  for (const path of paths) {
    const shared =
      path.startsWith("packages/") ||
      path.startsWith("shared/") ||
      path.startsWith(".github/workflows/") ||
      path.startsWith(".github/actions/") ||
      sharedFiles.has(path) ||
      /^tsconfig[^/]*\.json$/.test(path);
    studio ||= shared || path.startsWith("apps/my-dev-studio/");
  }
  return { studio };
}
function git(cwd: string, args: string[]) {
  return execFileSync("git", args, { cwd, encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] });
}
export function changedPaths(cwd: string, base: string, head: string, pullRequest = false) {
  if (![base, head].every((value) => /^[a-f\d]{40,64}$/i.test(value)))
    throw new Error("Expected commit IDs.");
  return git(cwd, [
    "diff",
    "--name-only",
    "--no-renames",
    "-z",
    pullRequest ? `${base}...${head}` : base,
    ...(pullRequest ? [] : [head]),
    "--",
  ])
    .split("\0")
    .filter(Boolean);
}
type WorkflowEvent = {
  before?: string;
  inputs?: { application?: string };
  pull_request?: { base: { sha: string }; head: { sha: string } };
};
export function deploymentSelection(
  eventName: string,
  event: WorkflowEvent,
  head: string,
  cwd: string,
) {
  if (eventName === "workflow_dispatch") {
    const app = event.inputs?.application ?? "all";
    if (app !== "all" && app !== "studio") throw new Error("Unknown application.");
    return { reason: "manual selection", studio: true };
  }
  const base = event.pull_request?.base.sha ?? event.before;
  if (!base || /^0+$/.test(base)) return { reason: "initial push", studio: true };
  try {
    return {
      ...classifyChanges(
        changedPaths(cwd, base, event.pull_request?.head.sha ?? head, eventName === "pull_request"),
      ),
      reason: "changed paths",
    };
  } catch {
    // Missing history must never suppress a Studio release.
    return { reason: "comparison unavailable", studio: true };
  }
}
export function currentDeployment(cwd: string, application: string, head: string) {
  if (application !== "studio") throw new Error("Unknown application.");
  const main = git(cwd, ["rev-parse", "origin/main"]).trim();
  // Skip older releases only when a later push affects Studio.
  return !classifyChanges(changedPaths(cwd, head, main)).studio;
}
function output(values: Record<string, boolean | string>, file?: string) {
  if (file) {
    const lines = Object.entries(values).map(([key, value]) => `${key}=${value}\n`);
    appendFileSync(file, lines.join(""));
  }
  process.stdout.write(`${JSON.stringify(values)}\n`);
}

function main() {
  // CI runs before dependency installation, so this entry uses only Node built-ins.
  if (process.argv[2] === "--paths") return output(classifyChanges(process.argv.slice(3)));
  const { values } = parseArgs({
    options: {
      current: { type: "string" },
      "event-name": { type: "string" },
      "event-path": { type: "string" },
      "github-output": { type: "string" },
      head: { type: "string" },
      "step-summary": { type: "string" },
    },
  });
  const { current, head, "github-output": file, "step-summary": summary } = values;
  if (!head) throw new Error("Provide --head <commit>.");
  if (current) return output({ current: currentDeployment(process.cwd(), current, head) }, file);
  const eventName = values["event-name"];
  const eventPath = values["event-path"];
  if (!eventName || !eventPath) throw new Error("Provide --event-name and --event-path.");
  const event = JSON.parse(readFileSync(eventPath, "utf8")) as WorkflowEvent;
  const selection = deploymentSelection(eventName, event, head, process.cwd());
  output(selection, file);
  if (summary)
    appendFileSync(
      summary,
      `### Deployment selection\n\nStudio: **${selection.studio}**\n\n${selection.reason}.\n`,
    );
}

if (import.meta.main) main();
