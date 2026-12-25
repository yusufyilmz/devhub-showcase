import { readdirSync } from "node:fs";
import { join } from "node:path";

import type { Command } from "commander";

import { addHelpCommand, entry, extension, forward } from "../shared/cli/commands.ts";
import { checkDescriptions } from "../shared/cli/help.ts";

export interface Subcommand {
  /** Set when the command works on the caller's directory instead of the repository. */
  cwd?: string;
  description: string;
  module: string;
}

export interface CommandGroup {
  description: string;
  name: string;
  subcommands: Record<string, Subcommand>;
}

// Checks with their own group entries; they are not listed as standalone checks.
const groupedChecks = new Set(["check-staged", "check-verify", "check-health"]);
let groups: CommandGroup[] = [];

/** Groups from the last registerCommands call, with their nested commands, for the generated catalog. */
export function commandGroups(): readonly CommandGroup[] {
  return groups;
}

/** The first word selects a subcommand. Other arguments go to the fallback, which owns its own help. */
function group(
  program: Command,
  name: string,
  description: string,
  subcommands: Record<string, Subcommand>,
  fallback?: string,
) {
  groups.push({ description, name, subcommands });
  const routes = new Map(
    Object.entries(subcommands).map(([sub, { module, cwd }]) => [sub, entry(module, cwd)]),
  );
  const fallbackRun = fallback ? entry(fallback) : undefined;
  const list = () =>
    Object.entries(subcommands)
      .map(([sub, { description: text }]) => `  ${sub.padEnd(18)}${text}`)
      .join("\n");
  forward(program, name, description, (args) => {
    const route = args[0] === undefined ? undefined : routes.get(args[0]);
    if (route) return route(args.slice(1));
    const help = args[0] === "--help" || args[0] === "-h";
    if (fallbackRun && !help) return fallbackRun(args);
    if (fallbackRun && help) {
      process.stdout.write(`Usage: devtools ${name} [command] [options]\n\nCommands:\n${list()}\n`);
      return 0;
    }
    process.stdout.write(`Usage: devtools ${name} <command>\n\nCommands:\n${list()}\n`);
    return help ? 0 : 1;
  });
}

export function registerCommands(program: Command) {
  groups = [];
  const register = (name: string, description: string, module = `${name}/cli`, cwd?: string) =>
    forward(program, name, description, entry(module, cwd));

  program.commandsGroup("Project tools");
  addHelpCommand(program);
  group(
    program,
    "check",
    "Check staged changes by default, or run one named check",
    {
      health: { description: "Collect maintenance reports", module: "checks/check-health" },
      "kebab-folders": {
        cwd: process.cwd(),
        description: "Rename folders and update references",
        module: "checks/kebab-folders/cli",
      },
      scripts: { description: "List and run the host check scripts", module: "checks/cli" },
      verify: {
        description: "Check, typecheck and test affected code",
        module: "checks/check-verify",
      },
      ...standaloneChecks(),
    },
    "checks/check-staged",
  );
  group(
    program,
    "generate",
    "Generate catalogs, exports, types, agent guides and DESIGN.md values",
    {
      agents: {
        description: "Generate the repository agent guide",
        module: "agents/instructions/cli",
      },
      catalog: { description: "Generate package catalogs", module: "generators/catalog/cli" },
      design: {
        description: "Fill DESIGN.md values from the project CSS",
        module: "generators/design/cli",
      },
      exports: {
        description: "Fill package exports from source folders",
        module: "generators/exports/cli",
      },
      types: {
        description: "Generate types from local Supabase with Biome",
        module: "generators/typegen/cli",
      },
    },
  );
  register("clean", "Remove build output, test artifacts or caches", "repository/clean/cli");
  register("lookup", "Search repository symbols and guides");
  register("skills", "Install, create, validate and link repository skills", "agents/skills/cli");
  register("storybook", "Manage Storybook titles", "storybook/cli");
  register("testing", "Convert mocks to import paths", "testing/cli", process.cwd());

  program.commandsGroup("Git workflows");
  group(
    program,
    "pr",
    "Prepare, commit and push changes",
    {
      precommit: {
        description: "Run package.json scripts before a commit",
        module: "repository/pr/precommit",
      },
      prepush: {
        description: "Run package.json scripts before a push",
        module: "repository/pr/prepush",
      },
    },
    "repository/pr/cli",
  );

  program.commandsGroup("Host integrations");
  group(
    program,
    "figma",
    "Compare releases, manage Code Connect and sync UI models",
    {
      "sync-ui-models": {
        description: "Sync files listed in repo-cli.json",
        module: "design/sync-ui-models/cli",
      },
    },
    "design/figma/cli",
  );
  register("ci", "Create Playwright summaries and visual reports", "ci/cli", process.cwd());
}

/** Every flat check-*.ts file in checks/ becomes one subcommand named after its suffix. */
function standaloneChecks(): Record<string, Subcommand> {
  const found: Record<string, Subcommand> = {};
  const dir = join(import.meta.dirname, "..", "checks");
  for (const file of readdirSync(dir, { withFileTypes: true })) {
    if (!file.isFile() || !file.name.endsWith(`.${extension}`)) continue;
    const base = file.name.slice(0, -extension.length - 1);
    if (!/^check-[a-z0-9-]+$/.test(base) || groupedChecks.has(base)) continue;
    found[base.slice("check-".length)] = {
      description: checkDescriptions[base] ?? "",
      module: `checks/${base}`,
    };
  }
  return found;
}
