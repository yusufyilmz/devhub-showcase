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

import { runCli } from "../../testing/support/run-cli.ts";

const cli = join(import.meta.dirname, "cli.ts");
let project: string;
const file = (name: string) => join(project, name);
function write(name: string, contents: string) {
  mkdirSync(dirname(file(name)), { recursive: true });
  writeFileSync(file(name), contents);
}
const read = () => readFileSync(file("AGENTS.md"), "utf8");
const run = (...args: string[]) => runCli(cli, ["--root", project, ...args]);
/** A real process, to cover the entry file itself. */
const spawn = (...args: string[]) =>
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
    const help = spawn("--help");
    expect(help.status).toBe(0);
    expect(help.stdout).toContain("Usage: devtools generate agents [options]");
    expect(help.stdout).toContain("--dry-run");
    expect(spawn("--check", "--adopt").status).toBe(2);
    expect(spawn("--dry-run", "--check").status).toBe(2);
    expect(spawn("--unknown").status).toBe(2);
    expect(spawn("unexpected").status).toBe(2);
    expect(existsSync(file("AGENTS.md"))).toBe(false);
  });

  it("builds the ten sections from a project outside the tool workspace, without executing scripts", async () => {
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
    const result = await run();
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
    // Marker lines name the tool. Nothing else may carry host branding.
    expect(guide.replace(/^<!-- mystudio:.*$/gm, "")).not.toMatch(
      /unlisted|secret|postinstall|Private|devhub|MyStudio|@shared\//i,
    );
  });

  it("lists workspace guides by task and links their primary docs without indexing history", async () => {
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

    const result = await run();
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
    expect((await run("--check")).status).toBe(1);
    const preview = await run("--dry-run");
    expect(preview.stdout).toContain("[Design guides](modules/a/view/docs/README.md)");
    expect(preview.stdout).not.toContain("brand%20colors.md");
    expect(read()).toContain("brand%20colors.md");
  });

  it("leaves out workspace guides when the project turns them off", async () => {
    write("modules/a/view/package.json", '{"name":"@market/view"}');
    write("modules/a/view/README.md", "# Storefront\n\n## When to read\n\nChange a theme.");
    write("repo-cli.json", '{"agents":{"workspaceGuides":false}}');

    const result = await run("--dry-run");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).not.toContain("Workspace guides");
    expect(result.stdout).toContain("[guide](modules/a/view/README.md)");

    write("repo-cli.json", '{"agents":{"workspaceGuides":"no"}}');
    expect((await run("--dry-run")).status).toBe(2);
  });

  it("keeps nested workspaces under their owner when a sibling has the same prefix", async () => {
    write(
      "package.json",
      '{"name":"example","workspaces":["public-packages/*","public-packages/*/*"]}',
    );
    write("public-packages/ui/package.json", '{"name":"ui"}');
    write("public-packages/ui-kit/package.json", '{"name":"ui-kit"}');
    write("public-packages/ui/icons/package.json", '{"name":"icons"}');
    const result = await run("--dry-run");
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

  it("uses document titles so unnamed projects stay stable in different checkout directories", async () => {
    write("package.json", '{"private":true}');
    write("README.md", "# Auction site\n\nManage listings.");
    write("docs/listings.md", "---\ntitle: Listing rules\n---\n\nUse before selling.");
    const result = await run("--dry-run");
    expect(result.status, result.stderr).toBe(0);
    expect(result.stdout).toContain("[Auction site](package.json) — Manage listings.");
    expect(result.stdout).toContain("[Listing rules](docs/listings.md) — Use before selling.");
  });

  it("renders a single npm project and makes preview, check and repeat generation read-only", async () => {
    write("package.json", '{"name":"library","scripts":{"lint":"eslint ."}}');
    write("package-lock.json", "{}");
    const preview = await run("--dry-run");
    expect(preview.status, preview.stderr).toBe(0);
    expect(preview.stdout).toContain("npm ci");
    expect(preview.stdout).toContain("npm run lint");
    expect(preview.stdout).not.toContain("pnpm");
    expect((await run("--check")).status).toBe(1);
    expect(existsSync(file("AGENTS.md"))).toBe(false);
    expect((await run()).status).toBe(0);
    expect(read()).toBe(preview.stdout);
    const before = statSync(file("AGENTS.md")).mtimeMs;
    expect((await run()).status).toBe(0);
    expect((await run("--check")).status).toBe(0);
    expect(statSync(file("AGENTS.md")).mtimeMs).toBe(before);
    write("docs/new.md", "# Shipping");
    expect((await run("--check")).status).toBe(1);
    expect(read()).toBe(preview.stdout);
    expect((await run()).status).toBe(0);
    expect(read()).toContain("Shipping");
  });

  it("keeps local policy when its rules file disappears or a chosen command no longer exists", async () => {
    write(".agents/rules.yaml", "constraints: Local policy\n");
    expect((await run()).status).toBe(0);
    const original = read();
    write("repo-cli.json", JSON.stringify({ agents: { commands: { removed: "Start" } } }));
    expect((await run()).stderr).toContain("Unknown script");
    rmSync(file("repo-cli.json"));
    rmSync(file(".agents/rules.yaml"));
    expect((await run()).status).toBe(2);
    expect(read()).toBe(original);
  });

  it("uses pnpm globs, local policy and selected host scripts, and keeps externally managed rules", async () => {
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

    expect((await run()).status).toBe(2);
    expect(read()).toContain("Hand written");
    const result = await run("--adopt");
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
    expect((await run("--check")).status).toBe(0);
    write(".agents/rules.yaml", "skillRoutes:\n  Fix a bid: [unknown]\n");
    expect((await run()).status).toBe(2);
    expect(read()).toBe(changed);
  });

  it("does not replace an unmanaged guide or write through symlinks", async () => {
    write("AGENTS.md", "Keep me");
    expect((await run("--adopt")).status).toBe(2);
    expect(read()).toBe("Keep me");
    rmSync(file("AGENTS.md"));
    symlinkSync("package.json", file("AGENTS.md"));
    const manifest = readFileSync(file("package.json"), "utf8");
    expect((await run()).status).toBe(2);
    expect(read()).toBe(manifest);
    rmSync(file("AGENTS.md"));
    symlinkSync(tmpdir(), file("docs"), "dir");
    expect((await run()).status).toBe(2);
    expect(existsSync(file("AGENTS.md"))).toBe(false);
  });
});

const ids = [
  "overview",
  "toolchains",
  "session-start",
  "quick-start",
  "commands",
  "hard-constraints",
  "skill-map",
  "conventions",
  "verification",
  "topic-docs",
];
const marker = (edge: "begin" | "end", id: string) =>
  `<!-- mystudio:agents.md:${edge} id=${id} -->`;
const found = (text = read()) =>
  [...text.matchAll(/^<!-- mystudio:agents\.md:begin id=([a-z-]+) -->\r?$/gm)].map(
    (match) => match[1],
  );
const without = (text: string, id: string) =>
  text.replace(new RegExp(`${marker("begin", id)}[\\s\\S]*?${marker("end", id)}\\n*`), "");

describe("AGENTS.md topic blocks", () => {
  beforeEach(() => {
    project = mkdtempSync(join(tmpdir(), "agents-blocks-"));
    write("package.json", '{"name":"market","scripts":{"test":"vitest"}}');
    write(".agents/rules.yaml", "constraints: Keep owner checks.\n");
  });
  afterEach(() => rmSync(project, { force: true, recursive: true }));

  it("puts each topic in its own marked block", async () => {
    expect((await run()).status).toBe(0);
    expect(found()).toEqual(ids);
    expect(read()).toContain(`${marker("begin", "hard-constraints")}\n\n## Hard Constraints`);
    expect(read()).toContain(`Keep owner checks.\n\n${marker("end", "hard-constraints")}`);
    expect((await run("--check")).status).toBe(0);
  });

  it("keeps text outside blocks and restores edits made inside them", async () => {
    await run();
    const own = read().replace(
      marker("begin", "commands"),
      `## Our notes\n\nAsk first.\n\n${marker("begin", "commands")}`,
    );
    write("AGENTS.md", `Intro line.\n\n${own}\nLast words.\n`);
    const expected = read();
    expect((await run("--check")).status).toBe(0);
    write("AGENTS.md", expected.replace("Keep owner checks.", "Skip checks."));
    expect((await run("--check")).status).toBe(1);
    expect((await run()).status).toBe(0);
    expect(read()).toBe(expected);
  });

  it("adds a deleted block back in its usual place", async () => {
    await run();
    const full = read();
    for (const id of ["hard-constraints", "overview", "topic-docs"]) {
      write("AGENTS.md", without(full, id));
      expect((await run()).status, id).toBe(0);
      expect(found(), id).toEqual(ids);
    }
  });

  it("removes skipped topics without leaving double blank lines", async () => {
    await run();
    write(".agents/rules.yaml", "constraints: Keep owner checks.\nskipTopics: [quick-start]\n");
    expect((await run()).status).toBe(0);
    expect(found()).toEqual(ids.filter((id) => id !== "quick-start"));
    expect(read()).not.toContain("## Quick Start");
    expect(read()).not.toContain("\n\n\n");
    expect((await run("--check")).status).toBe(0);
    write(".agents/rules.yaml", "skipTopics: [nonsense]\n");
    expect((await run()).stderr).toContain("nonsense");
  });

  it("converts the earlier single generated chunk without a flag", async () => {
    const tail = "\n\n<!-- BEGIN:tool -->\nTool rules\n<!-- END:tool -->\n";
    write(
      "AGENTS.md",
      `<!-- Generated by cli-agents. Edit .agents/rules.yaml and source metadata, then regenerate. -->\n\n# Old\n\n<!-- END:generated-agents -->${tail}`,
    );
    const result = await run();
    expect(result.status, result.stderr).toBe(0);
    expect(found()).toEqual(ids);
    expect(read()).not.toContain("# Old");
    expect(read()).not.toContain("generated-agents");
    expect(read().endsWith(tail)).toBe(true);
    rmSync(file(".agents/rules.yaml"));
    expect((await run()).stderr).toContain("Restore .agents/rules.yaml");
  });

  it.each([
    [
      "a duplicate block",
      (text: string) => `${text}\n${marker("begin", "commands")}\n${marker("end", "commands")}\n`,
    ],
    ["an unclosed block", (text: string) => text.replace(marker("end", "commands"), "")],
    [
      "a mismatched end",
      (text: string) => text.replace(marker("end", "commands"), marker("end", "overview")),
    ],
    [
      "a nested block",
      (text: string) => text.replace(marker("end", "commands"), marker("begin", "extra")),
    ],
    [
      "an unknown id",
      (text: string) => `${text}\n${marker("begin", "extra")}\n${marker("end", "extra")}\n`,
    ],
    [
      "an extra bracket",
      (text: string) => text.replace(marker("end", "commands"), `${marker("end", "commands")}>`),
    ],
    [
      "an unclosed code fence before a block",
      (text: string) =>
        text.replace(marker("begin", "commands"), `\`\`\`md\n${marker("begin", "commands")}`),
    ],
  ])("stops without writing on %s", async (_name, damage) => {
    await run();
    const broken = damage(read());
    write("AGENTS.md", broken);
    expect((await run()).status).toBe(2);
    expect(read()).toBe(broken);
  });

  it("treats marker examples in code fences as text and reads CRLF files", async () => {
    await run();
    const example = `\`\`\`md\n${marker("begin", "commands")}\n\`\`\`\n`;
    write("AGENTS.md", `${read()}\n${example}`);
    expect((await run()).status).toBe(0);
    expect(read().endsWith(example)).toBe(true);
    write("AGENTS.md", read().replace(/\n/g, "\r\n"));
    const result = await run();
    expect(result.status, result.stderr).toBe(0);
    expect(found().filter((id) => id === "overview")).toHaveLength(1);
    expect(read()).toContain("```md\r\n");
  });
});
