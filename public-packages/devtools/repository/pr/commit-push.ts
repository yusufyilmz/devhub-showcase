import { basename, relative } from "node:path";

import { run, runScript } from "../../shared/cli/run.ts";
import { repoRoot, workspacePackageDirs } from "../../shared/repository/repository.ts";
import { settings } from "../../shared/settings.ts";
import { pullRequestBase } from "./base.ts";
import { stagedPaths } from "./staged.ts";

function fixTopic(path: string, workspaces: string[]) {
  if (path.startsWith(".github/")) return "CI";
  if (path.startsWith("docs/") || path.endsWith(".md")) return "docs";
  if (/\.(test|spec)\.[^/]+$/.test(path) || /(^|\/)tests?\//.test(path)) return "tests";
  const workspace = workspaces.find((directory) => path.startsWith(`${directory}/`));
  return workspace ? basename(workspace) : "problems";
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
  const { remote } = pullRequestBase();
  if (mode === "all") {
    const status = runScript("pr:prepare") || run("git", ["add", "-A"]);
    if (status) return status;
  }

  const paths = stagedPaths();
  if (!paths[0]) throw new Error("No staged changes to commit.");
  const workspaces = workspacePackageDirs(repoRoot).map((directory) =>
    relative(repoRoot, directory),
  );
  const topic = fixTopic(paths[0], workspaces);
  const shared = paths.every((path) => fixTopic(path, workspaces) === topic);
  const commitMessage = formatCommitMessage(message, shared ? topic : "problems");

  return (
    // Apply staged fixes before verification. The commit hook runs the same script again.
    (mode === "staged" ? runScript("precommit") : 0) ||
    runScript(settings.pr?.verify ?? "verify:affected") ||
    run("git", ["commit", "-m", commitMessage]) ||
    run("git", ["push", "--set-upstream", remote, "HEAD"])
  );
}
