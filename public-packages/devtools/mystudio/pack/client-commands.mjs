import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { delimiter, join, resolve, sep } from "node:path";

/** Exercise the installed binaries in a project with no checkout, workspaces or host tasks. */
export async function checkClientCommands(t, dir) {
  let completed = false;
  await t.test("runs installed devtools commands in a standalone app", (client) => {
    const root = join(dir, "client app");
    const bin = join(dir, "node_modules/.bin");
    const src = join(root, "src");
    mkdirSync(src, { recursive: true });
    const write = (file, value) => writeFileSync(join(root, file), value);
    const read = (file) => readFileSync(join(root, file), "utf8");
    // Exclude the checkout but retain package managers installed by the CI runner.
    const checkout = resolve(import.meta.dirname, "../../../..") + sep;
    const env = {
      HOME: root,
      npm_config_userconfig: join(root, ".npmrc"),
      PATH: [
        bin,
        ...process.env.PATH.split(delimiter).filter(
          (part) => part && !resolve(part).startsWith(checkout),
        ),
      ].join(delimiter),
    };
    const execute = (command, ...args) =>
      execFileSync(join(bin, command), args, { cwd: src, encoding: "utf8", env });
    const cli = (...args) => execute("devtools", ...args);
    write(
      "package.json",
      JSON.stringify({
        exports: { default: "./src/index.ts", import: "./src/index.ts" },
        name: "standalone-sample",
        scripts: { "check:sample": "node sample.mjs", test: "node sample.mjs" },
        version: "1.0.0",
      }),
    );
    write("src/index.ts", "export const SampleWidget = 1;\n");
    write("README.md", "# Standalone sample\n");
    write("sample.mjs", 'console.log("client", process.argv.slice(2).join(","));\n');

    const commands = Array.from(
      cli("--help").matchAll(/^ {2}([a-z][\w-]+)\s/gm),
      ([, name]) => name,
    );
    client.assert.ok(commands.includes("check") && commands.includes("generate"));
    client.assert.ok(!commands.includes("setup"));
    for (const command of commands) {
      if (command !== "help") client.assert.match(cli(command, "--help"), /Usage:/, command);
    }
    client.assert.match(cli("check", "exports"), /standalone-sample/);
    client.assert.match(cli("generate", "catalog"), /Generated 1/);
    client.assert.doesNotMatch(read("CATALOG.md"), /SampleWidget/);
    client.assert.match(
      read("CATALOG.md"),
      /devtools lookup "standalone-sample" --package standalone-sample/,
    );
    client.assert.match(read("CATALOG.md"), /\[package\.json\]\(package\.json\)/);
    client.assert.match(cli("check", "catalogs"), /Checked 1/);
    client.assert.match(cli("generate", "agents", "--dry-run"), /standalone-sample/);
    client.assert.equal(existsSync(join(root, "AGENTS.md")), false);
    cli("generate", "agents");
    cli("check", "agents");
    cli("check", "links", "--no-external");
    client.assert.ok(JSON.parse(execute("devtools", "lookup", "SampleWidget")).sources.symbol > 0);
    mkdirSync(join(root, "node_modules/@mystudio/ui"), { recursive: true });
    write("node_modules/@mystudio/ui/package.json", '{"version":"9.0.0"}');
    write(
      "node_modules/@mystudio/ui/CATALOG.md",
      "<!-- BEGIN:component-catalog -->\n\nButton\n\n<!-- END:component-catalog -->\n",
    );
    client.assert.match(
      cli("skills", "install", "using-mystudio-ui"),
      /using-mystudio-ui\/SKILL\.md/,
    );
    client.assert.match(read(".agents/skills/using-mystudio-ui/SKILL.md"), /@mystudio\/ui/);
    client.assert.match(cli("check", "scripts", "sample", "--flag", "a b"), /client --flag,a b/);
    client.assert.match(cli("check", "unit", "--flag", "a b"), /client --flag,a b/);
    write("package-lock.json", "{}");
    client.assert.match(cli("check", "unit", "--flag", "a b"), /client --flag,a b/);
    cli("check", "size", "--files");
    cli("check", "todos");
    write(
      "src/results.json",
      JSON.stringify({
        stats: { expected: 1, flaky: 0, skipped: 0, unexpected: 0 },
        suites: [],
      }),
    );
    client.assert.match(cli("ci", "playwright-summary", "Browser", "results.json"), /1 passed/);
    mkdirSync(join(src, "screenshots"));
    cli("ci", "visual-report", "results.json", "screenshots", "review.html");
    client.assert.match(read("src/review.html"), /No differences/);
    write(
      "repo-cli.json",
      JSON.stringify({
        figma: {
          fileUrl: "https://www.figma.com/design/Example/sample",
          pages: ["3:5"],
          register: "design.csv",
        },
        uiModels: { files: { "sample.ts": "src/index.ts" } },
        uiSource: "client-ui",
      }),
    );
    cli("figma", "sync-ui-models", "--dry-run");
    client.assert.equal(existsSync(join(root, "client-ui")), false);
    cli("figma", "sync-ui-models");
    cli("figma", "sync-ui-models", "--check");
    client.assert.match(read("client-ui/sample.ts"), /SampleWidget/);

    write(
      "design.csv",
      "record,figma_nodes,export,source,stories,tests,css,code_connect\nfamily,3:5,SampleWidget,src/index.ts,,,,",
    );
    for (const [version, opacity] of [
      ["1", 1],
      ["2", 0.5],
    ]) {
      const document = { children: [], id: "3:5", name: "Sample", opacity, type: "COMPONENT" };
      write(`${version}.json`, JSON.stringify({ nodes: { "3:5": { document } }, version }));
    }
    const diff = cli("figma", "diff", "--from", "1.json", "--to", "2.json", "--json");
    client.assert.equal(JSON.parse(diff).changes[0].code.export, "SampleWidget");

    mkdirSync(join(root, ".config/ui-effects"), { recursive: true });
    write(".config/ui-effects/component-baseline.json", "{}");
    write(".config/ui-effects/allowlist.json", "[]");
    write(".config/ui-effects/figma-snapshot.json", '{"nodes":{}}');
    write("client-ui/Sample.figma.ts", "// node-id=3-5");
    const script = cli("check", "ui-effects", "--figma-script");
    client.assert.match(script, /async function exportEffects/);
    client.assert.ok(script.includes('return await exportEffects(["3:5"], null);'));
    completed = true;
  });
  // Node reports a failed subtest without rejecting its promise. Stop before retaining the archive.
  t.assert.ok(completed, "Standalone client checks did not complete");
}
