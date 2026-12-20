import { execFileSync } from "node:child_process";
import { appendFileSync, readFileSync } from "node:fs";
import { parseArgs } from "node:util";

// CI runs this before dependencies are installed, so it uses only Node built-ins.

export type ChangeRules = {
  /** Name of the app. It is also the output key. */
  app: string;
  /** Path prefixes that belong only to this app. */
  appPaths: readonly string[];
  /** Path prefixes that affect the app and every other app. */
  sharedPaths: readonly string[];
  /** Exact file paths that affect every app. */
  sharedFiles: readonly string[];
};

export const defaultRules: ChangeRules = {
  app: "app",
  appPaths: [],
  sharedFiles: [
    "package.json",
    "pnpm-lock.yaml",
    "pnpm-workspace.yaml",
    "package-lock.json",
    "yarn.lock",
    "turbo.json",
    "biome.json",
    ".npmrc",
    ".node-version",
    ".nvmrc",
  ],
  sharedPaths: [".github/workflows/", ".github/actions/"],
};

type WorkflowEvent = {
  before?: string;
  inputs?: { application?: string };
  pull_request?: { base: { sha: string }; head: { sha: string } };
};

export function classifyChanges(paths: readonly string[], rules: ChangeRules = defaultRules) {
  const files = new Set(rules.sharedFiles);
  const prefixes = [...rules.sharedPaths, ...rules.appPaths];
  const changed = paths.some(
    (path) =>
      files.has(path) ||
      /^tsconfig[^/]*\.json$/.test(path) ||
      prefixes.some((prefix) => path.startsWith(prefix)),
  );
  return { [rules.app]: changed } as Record<string, boolean>;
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

export function deploymentSelection(
  eventName: string,
  event: WorkflowEvent,
  head: string,
  cwd: string,
  rules: ChangeRules = defaultRules,
) {
  const all = { [rules.app]: true };
  if (eventName === "workflow_dispatch") {
    const app = event.inputs?.application ?? "all";
    if (app !== "all" && app !== rules.app) throw new Error("Unknown application.");
    return { reason: "manual selection", ...all } as Record<string, boolean | string>;
  }
  const base = event.pull_request?.base.sha ?? event.before;
  if (!base || /^0+$/.test(base)) return { reason: "initial push", ...all };
  try {
    return {
      ...classifyChanges(
        changedPaths(cwd, base, event.pull_request?.head.sha ?? head, eventName === "pull_request"),
        rules,
      ),
      reason: "changed paths",
    };
  } catch {
    // Missing history must never suppress a release.
    return { reason: "comparison unavailable", ...all };
  }
}

export function currentDeployment(
  cwd: string,
  application: string,
  head: string,
  rules: ChangeRules = defaultRules,
  branch = "origin/main",
) {
  if (application !== rules.app) throw new Error("Unknown application.");
  const latest = git(cwd, ["rev-parse", branch]).trim();
  // Skip older releases only when a later push affects the app.
  return !classifyChanges(changedPaths(cwd, head, latest), rules)[rules.app];
}

function output(values: Record<string, boolean | string>, file?: string) {
  if (file) {
    const lines = Object.entries(values).map(([key, value]) => `${key}=${value}\n`);
    appendFileSync(file, lines.join(""));
  }
  process.stdout.write(`${JSON.stringify(values)}\n`);
}

export const usage = `Usage: changes [options] [paths...]

Decide whether an app is affected by a change and write GitHub outputs.

Modes:
  --paths <paths...>        Classify the listed paths
  --event-name <name> --event-path <file> --head <sha>
                            Classify a GitHub push, pull request or manual run
  --current <app> --head <sha>
                            Print current=false when a later push on --branch affects the app

Rules (each flag replaces its default):
  --app <name>              App name and output key
  --app-path <prefix>       Path prefix owned by the app (repeatable)
  --shared-path <prefix>    Path prefix that affects the app (repeatable)
  --shared-file <file>      Exact file that affects the app (repeatable)
  --branch <ref>            Branch for --current (default origin/main)

Output:
  --github-output <file>    Append key=value lines
  --step-summary <file>     Append a Markdown summary
`;

/** Run the command. Hosts pass their own rules as defaults. */
export function main(argv: string[], defaults: ChangeRules = defaultRules) {
  const { values, positionals } = parseArgs({
    allowPositionals: true,
    args: argv,
    options: {
      app: { type: "string" },
      "app-path": { multiple: true, type: "string" },
      branch: { type: "string" },
      current: { type: "string" },
      "event-name": { type: "string" },
      "event-path": { type: "string" },
      "github-output": { type: "string" },
      head: { type: "string" },
      help: { short: "h", type: "boolean" },
      paths: { type: "boolean" },
      "shared-file": { multiple: true, type: "string" },
      "shared-path": { multiple: true, type: "string" },
      "step-summary": { type: "string" },
    },
  });
  if (values.help) return void process.stdout.write(usage);
  const rules: ChangeRules = {
    app: values.app ?? defaults.app,
    appPaths: values["app-path"] ?? defaults.appPaths,
    sharedFiles: values["shared-file"] ?? defaults.sharedFiles,
    sharedPaths: values["shared-path"] ?? defaults.sharedPaths,
  };
  if (rules.appPaths.length === 0) throw new Error("Provide at least one --app-path <prefix>.");
  if (values.paths) return output(classifyChanges(positionals, rules));
  const { current, head, "github-output": file, "step-summary": summary } = values;
  if (!head) throw new Error("Provide --head <commit>.");
  if (current)
    return output(
      { current: currentDeployment(process.cwd(), current, head, rules, values.branch) },
      file,
    );
  const eventName = values["event-name"];
  const eventPath = values["event-path"];
  if (!eventName || !eventPath) throw new Error("Provide --event-name and --event-path.");
  const event = JSON.parse(readFileSync(eventPath, "utf8")) as WorkflowEvent;
  const selection = deploymentSelection(eventName, event, head, process.cwd(), rules);
  output(selection, file);
  if (summary)
    appendFileSync(
      summary,
      `### Deployment selection\n\n${rules.app}: **${selection[rules.app]}**\n\n${selection.reason}.\n`,
    );
}

if (import.meta.main) main(process.argv.slice(2));
