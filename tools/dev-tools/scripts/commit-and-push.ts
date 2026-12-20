import { run } from "../checks/run.ts";
import { stagedPaths } from "./staged.ts";

function fixTopic(path: string) {
  if (path.startsWith(".github/")) return "CI";
  if (path.startsWith("docs/") || path.endsWith(".md")) return "docs";
  if (/\.(test|spec)\.[^/]+$/.test(path) || /(^|\/)tests?\//.test(path)) return "tests";
  return /^(apps|packages)\/([^/]+)\//.exec(path)?.[2] ?? "problems";
}

function formatCommitMessage(message: string | undefined, topic: string) {
  const text = message?.trim();
  if (!text || text === "fix") return `fix: ${topic}`;
  if (/^(Merge|Revert|fixup!|squash!) /.test(text)) return text;

  const conventionalPrefix =
    /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([\w./-]+\))?!?:/;
  const prefix = conventionalPrefix.exec(text)?.[0];
  if (!prefix) return `fix: ${text}`;

  return `${prefix} ${text.slice(prefix.length).trimStart() || topic}`;
}

export function commitAndPush(mode: "staged" | "all", message?: string): number {
  if (message?.trim() === "") throw new Error("Provide a nonempty commit message or omit it.");
  if (mode === "all") {
    const status = run("pnpm", ["pr:prepare"]) || run("git", ["add", "-A"]);
    if (status) return status;
  }

  const paths = stagedPaths();
  if (!paths[0]) throw new Error("No staged changes to commit.");
  const topic = fixTopic(paths[0]);
  const sharedTopic = paths.every((path) => fixTopic(path) === topic) ? topic : "problems";
  const commitMessage = formatCommitMessage(message, sharedTopic);

  if (mode === "staged") {
    const status = run("pnpm", ["pr:prepare", "--staged"]);
    if (status) return status;
  }
  return (
    run("pnpm", ["verify:affected"]) ||
    run("git", ["commit", "-m", commitMessage]) ||
    run("pnpm", ["pr:push"])
  );
}
