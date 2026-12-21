import { spawnSync } from "node:child_process";
import {
  existsSync,
  mkdirSync,
  mkdtempSync,
  readFileSync,
  rmSync,
  statSync,
  symlinkSync,
  writeFileSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { dirname, join } from "node:path";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

const cli = join(import.meta.dirname, "cli.ts");
let project: string;
const file = (name: string) => join(project, name);
function write(name: string, contents: string) {
  mkdirSync(dirname(file(name)), { recursive: true });
  writeFileSync(file(name), contents);
}
const read = () => readFileSync(file("AGENTS.md"), "utf8");
const run = (...args: string[]) =>
  spawnSync(process.execPath, [cli, "--root", project, ...args], { encoding: "utf8" });

describe("AGENTS.md generation", () => {
  beforeEach(() => {
    project = mkdtempSync(join(tmpdir(), "agents-guide-"));
    write(
      "package.json",
      JSON.stringify({
        description: "The auction site.",
        name: "market",
        packageManager: "pnpm@10.1.0",
        scripts: { dev: "echo secret_command_body", postinstall: "exit 1", test: "vitest" },
        workspaces: ["modules/*/*", "!modules/a/ignored"],
      }),
    );
  });
  afterEach(() => rmSync(project, { force: true, recursive: true }));

  it("prints Commander help and rejects conflicting or invalid arguments before writing", () => {
    const help = run("--help");
    expect(help.status).toBe(0);
    expect(help.stdout).toContain("Usage: agents [options]");
    expect(help.stdout).toContain("--dry-run");
    expect(run("--check", "--adopt").status).toBe(2);
    expect(run("--dry-run", "--check").status).toBe(2);
    expect(run("--unknown").status).toBe(2);
    expect(run("unexpected").status).toBe(2);
    expect(existsSync(file("AGENTS.md"))).toBe(false);
  });

  it("builds the ten sections from a project outside the tool workspace, without executing scripts", () => {
    write(".nvmrc", "22.8.0\n");
    write(
      "modules/a/view/package.json",
      JSON.stringify({ dependencies: { react: "19", typescript: "5" }, name: "@market/view" }),
    );
    write("modules/a/view/AGENTS.md", "# View rules");
    write("modules/a/view/README.md", "# View setup\n\nRead for the view.");
    write("modules/a/view/docs/internal.md", "# Internal guide");
    write("modules/README.md", "# Modules\n\nChoose a module.");
    write("modules/a/ignored/package.json", '{"name":"unlisted"}');
    write(
      ".agents/skills/design-review/SKILL.md",
      "---\nname: design-review\ndescription: Check the contrast.\n---\n# Review\n\nPrivate skill body",
    );
    write(".agents/agents/reviewer.md", "---\nname: reviewer\ndescription: Review diffs.\n---");
    write(
      "docs/bids.md",
      "# Bidding\n\n## When to read\n\nBefore placing a bid.\n\n## Details\n\nPrivate details",
    );
    write("docs/help/shipping.md", "# Shipping");
    write("docs/rules/README.md", "# Shop rules");
    write("docs/rules/internal.md", "# Private details");
    write("README.md", "# Market\n");
    write(".env", "HIDDEN_DATA=secret");
    const result = run();
    expect(result.status, result.stderr).toBe(0);
    const guide = read();
    expect(guide.match(/^#{1,2} .+$/gm)).toEqual([
      "# AGENTS.MD",
      "## Project Overview",
      "## Languages and Toolchains",
      "## Session Start Protocol",
      "## Quick Start",
      "## Daily Commands",
      "## Hard Constraints",
      "## Skill Map",
      "## Conventions",
      "## Verification Gates",
      "## Topic Docs and When to Read",
    ]);
    for (const expected of [
      "market",
      "The auction site.",
      "22.8.0",
      "pnpm@10.1.0",
      "pnpm dev",
      "pnpm test",
      "TypeScript",
      "React",
      "@market/view",
      "modules/a/view/AGENTS.md",
      "modules/a/view/README.md",
      "design-review/SKILL.md",
      "Check the contrast.",
      "agents/reviewer.md",
      "Bidding",
      "Before placing a bid.",
      "docs/help/shipping.md",
      "Shop rules",
    ])
      expect(guide).toContain(expected);
    expect(guide).toContain(
      "- `modules/` ([guide](modules/README.md))\n  - `a/`\n    - [`view/`](modules/a/view/package.json) — `@market/view`",
    );
    expect(guide).toContain("| Check the contrast. | [design-review]");
    expect(guide.match(/modules\/README\.md/g)).toHaveLength(1);
    expect(guide.match(/modules\/a\/view\/README\.md/g)).toHaveLength(1);
    expect(guide).not.toContain("modules/a/view/docs");
    expect(guide).not.toMatch(/unlisted|secret|postinstall|Private|devhub|MyStudio|@shared\//i);
  });

  it("lists workspace guides by task and links their primary docs without indexing history", () => {
    write("modules/a/view/package.json", '{"name":"@market/view"}');
    write(
      "modules/a/view/README.md",
      "# Storefront\n\nOverview.\n\n## When to read\n\nChange a theme. More details.",
    );
    write("modules/a/view/docs/brand colors.md", "# Brand colors");
    write("modules/a/view/docs/forms.mdx", "# Forms");
    write("modules/a/view/docs/history/old.md", "# Earlier designs");
    write("modules/a/view/docs/data.csv", "private");
    write("modules/a/model/package.json", '{"name":"@market/model"}');
    write("modules/a/model/README.md", "# Contracts\n\n## When to use\n\nValidate a listing.");
    write("modules/a/ignored/package.json", '{"name":"ignored"}');
    write("modules/a/ignored/README.md", "# Excluded\n\n## When to read\n\nNever.");
    write("docs/listings.md", "# Listings\n\nPublish a listing.");

    const result = run();
    expect(result.status, result.stderr).toBe(0);
    const topics = read().split("## Topic Docs and When to Read")[1];
    expect(topics).toContain("[Listings](docs/listings.md) — Publish a listing.");
    expect(topics).toContain("[Contracts](modules/a/model/README.md) — Validate a listing.");
    expect(topics).toContain("[Storefront](modules/a/view/README.md) — Change a theme.");
    expect(topics).toContain("](modules/a/view/docs)");
    expect(topics).toContain("[Brand colors](modules/a/view/docs/brand%20colors.md)");
    expect(topics).toContain("[Forms](modules/a/view/docs/forms.mdx)");
    expect(topics).not.toMatch(/More details|Earlier designs|data\.csv|Excluded|model\/docs/);

    write("modules/a/view/docs/README.md", "# Design guides");
    expect(run("--check").status).toBe(1);
    const preview = run("--dry-run");
    expect(preview.stdout).toContain("[Design guides](modules/a/view/docs/README.md)");
    expect(preview.stdout).not.toContain("brand%20colors.md");
    expect(read()).toContain("brand%20colors.md");
  });

  it("leaves out workspace guides when the project turns them off", () => {
    write("modules/a/view/package.json", '{"name":"@market/view"}');
    write("modules/a/view/README.md", "# Storefront\n\n## When to read\n\nChange a theme.");
    write("repo-cli.json", '{"agents":{"workspaceGuides":false}}');

    const result = run("--dry-run");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).not.toContain("Workspace guides");
    expect(result.stdout).toContain("[guide](modules/a/view/README.md)");

    write("repo-cli.json", '{"agents":{"workspaceGuides":"no"}}');
    expect(run("--dry-run").status).toBe(2);
  });

  it("keeps nested workspaces under their owner when a sibling has the same prefix", () => {
    write(
      "package.json",
      '{"name":"example","workspaces":["public-packages/*","public-packages/*/*"]}',
    );
    write("public-packages/ui/package.json", '{"name":"ui"}');
    write("public-packages/ui-kit/package.json", '{"name":"ui-kit"}');
    write("public-packages/ui/icons/package.json", '{"name":"icons"}');
    const result = run("--dry-run");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain(
      [
        "- `public-packages/`",
        "  - [`ui/`](public-packages/ui/package.json)",
        "    - [`icons/`](public-packages/ui/icons/package.json)",
        "  - [`ui-kit/`](public-packages/ui-kit/package.json)",
      ].join("\n"),
    );
  });

  it("uses document titles so unnamed projects stay stable in different checkout directories", () => {
    write("package.json", '{"private":true}');
    write("README.md", "# Auction site\n\nManage listings.");
    write("docs/listings.md", "---\ntitle: Listing rules\n---\n\nUse before selling.");
    const result = run("--dry-run");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("[Auction site](package.json) — Manage listings.");
    expect(result.stdout).toContain("[Listing rules](docs/listings.md) — Use before selling.");
  });

  it("renders a single npm project and makes preview, check and repeat generation read-only", () => {
    write("package.json", '{"name":"library","scripts":{"lint":"eslint ."}}');
    write("package-lock.json", "{}");
    const preview = run("--dry-run");
    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("npm ci");
    expect(preview.stdout).toContain("npm run lint");
    expect(preview.stdout).not.toContain("pnpm");
    expect(run("--check").status).toBe(1);
    expect(existsSync(file("AGENTS.md"))).toBe(false);
    expect(run().status).toBe(0);
    expect(read()).toBe(preview.stdout);
    const before = statSync(file("AGENTS.md")).mtimeMs;
    expect(run().status).toBe(0);
    expect(run("--check").status).toBe(0);
    expect(statSync(file("AGENTS.md")).mtimeMs).toBe(before);
    write("docs/new.md", "# Shipping");
    expect(run("--check").status).toBe(1);
    expect(read()).toBe(preview.stdout);
    expect(run().status).toBe(0);
    expect(read()).toContain("Shipping");
  });

  it("keeps local policy when its rules file disappears or a chosen command no longer exists", () => {
    write(".agents/rules.yaml", "constraints: Local policy\n");
    expect(run().status).toBe(0);
    const original = read();
    write("repo-cli.json", JSON.stringify({ agents: { commands: { removed: "Start" } } }));
    expect(run().stderr).toContain("Unknown script");
    rmSync(file("repo-cli.json"));
    rmSync(file(".agents/rules.yaml"));
    expect(run().status).toBe(2);
    expect(read()).toBe(original);
  });

  it("uses pnpm globs, local policy and selected host scripts, and keeps externally managed rules", () => {
    const rules = "<!-- BEGIN:tool -->\n# Tool rules\n<!-- END:tool -->\n";
    write("AGENTS.md", `# Hand written\n\n${rules}`);
    write("pnpm-workspace.yaml", "packages: ['services/*']\n");
    write("services/shop/package.json", '{"name":"shop"}');
    write("repo-cli.json", JSON.stringify({ agents: { commands: { dev: "Start the shop" } } }));
    write(
      ".agents/rules.yaml",
      "constraints: Keep owner checks.\nskillRoutes:\n  Review a listing: [review]\n",
    );
    write(".agents/skills/review/SKILL.md", "# Review\n");
    write("docs/conventions.md", "# Conventions\n\n## Tests, commits and documentation\n");

    expect(run().status).toBe(2);
    expect(read()).toContain("Hand written");
    const result = run("--adopt");
    expect(result.status, result.stderr).toBe(0);
    expect(read()).toContain("Keep owner checks.");
    expect(read()).toContain("services/shop");
    expect(read()).toContain("Start the shop");
    expect(read()).toContain("| Review a listing | [Review](.agents/skills/review/SKILL.md)");
    expect(read()).toContain(
      "## Conventions\n\nRead [engineering conventions](docs/conventions.md)",
    );
    expect(read()).toContain("docs/conventions.md#tests-commits-and-documentation");
    expect(read().split("## Daily Commands")[1]?.split("## Hard Constraints")[0]).not.toContain(
      "pnpm test",
    );
    expect(read()).toContain("Other checks: `pnpm test`.");
    expect(read()).not.toMatch(/Other checks:.*pnpm dev/);
    expect(read().endsWith(rules)).toBe(true);
    const changed = read().replace("Tool rules", "Tool v2");
    write("AGENTS.md", changed);
    expect(run("--check").status).toBe(0);
    write(".agents/rules.yaml", "skillRoutes:\n  Fix a bid: [unknown]\n");
    expect(run().status).toBe(2);
    expect(read()).toBe(changed);
  });

  it("does not replace an unmanaged guide or write through symlinks", () => {
    write("AGENTS.md", "Keep me");
    expect(run("--adopt").status).toBe(2);
    expect(read()).toBe("Keep me");
    rmSync(file("AGENTS.md"));
    symlinkSync("package.json", file("AGENTS.md"));
    const manifest = readFileSync(file("package.json"), "utf8");
    expect(run().status).toBe(2);
    expect(read()).toBe(manifest);
    rmSync(file("AGENTS.md"));
    symlinkSync(tmpdir(), file("docs"), "dir");
    expect(run().status).toBe(2);
    expect(existsSync(file("AGENTS.md"))).toBe(false);
  });
});
