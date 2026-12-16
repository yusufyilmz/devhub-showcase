import { execFileSync, spawnSync } from "node:child_process";

function run(command, args) {
  const result = spawnSync(command, args, { stdio: "inherit" });
  if (result.error) {
    console.error(result.error.message);
  }
  if (result.status !== 0) {
    process.exit(result.status ?? 1);
  }
}

function fixTopic(path) {
  if (path.startsWith(".github/")) return "CI";
  if (path.startsWith("docs/") || path.endsWith(".md")) return "docs";
  if (/\.(test|spec)\.[^/]+$/.test(path) || /(^|\/)tests?\//.test(path)) return "tests";
  return /^(apps|packages)\/([^/]+)\//.exec(path)?.[2] ?? "problems";
}

function formatCommitMessage(message, topic) {
  const text = message?.trim();
  if (!text || text === "fix") return `fix: ${topic}`;
  if (/^(Merge|Revert|fixup!|squash!) /.test(text)) return text;

  const conventionalPrefix =
    /^(build|chore|ci|docs|feat|fix|perf|refactor|revert|style|test)(\([\w./-]+\))?!?:/;
  const prefix = conventionalPrefix.exec(text)?.[0];
  if (!prefix) return `fix: ${text}`;

  return `${prefix} ${text.slice(prefix.length).trimStart() || topic}`;
}

const [mode, message, ...extraArgs] = process.argv.slice(2);
if (extraArgs.length > 0 || message?.trim() === "") {
  const script = mode === "all" ? "pr:stage-commit-push" : "pr:commit-push";
  console.error(`Usage: pnpm ${script} ["commit message"]`);
  process.exit(1);
}

if (mode === "all") {
  run("pnpm", ["pr:prepare"]);
  run("git", ["add", "-A"]);
}

const paths = execFileSync("git", ["diff", "--cached", "--name-only", "--no-renames", "-z"], {
  encoding: "utf8",
})
  .split("\0")
  .filter(Boolean);
if (paths.length === 0) {
  console.error("No staged changes to commit.");
  process.exit(1);
}

const topic = fixTopic(paths[0]);
const sharedTopic = paths.every((path) => fixTopic(path) === topic) ? topic : "problems";
const commitMessage = formatCommitMessage(message, sharedTopic);

if (mode === "staged") run("pnpm", ["pr:prepare", "--staged"]);
run("pnpm", ["verify:affected"]);
run("git", ["commit", "-m", commitMessage]);
run("pnpm", ["pr:push"]);
