import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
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
const read = () => readFileSync(file("DESIGN.md"), "utf8");
const run = (...args: string[]) => runCli(cli, ["--root", project, ...args]);
/** A real process, to cover the entry file itself. */
const spawn = (...args: string[]) =>
  spawnSync(process.execPath, [cli, "--root", project, ...args], { encoding: "utf8" });

const css = `:root { --spacing: 0.25rem; --spacing-md: 1rem; --radius-md: calc(0.375rem * 2); --radius-full: 9999px; --ink: rgb(11 17 27); }
[data-mode="light"] { --background: #ffffff; --primary: light-dark(#111111, #eeeeee); }
[data-mode="dark"] { --background: var(--ink); --primary: light-dark(#111111, #eeeeee); }
`;
const design = {
  colors: ["background", "primary"],
  css: "styles/app.css",
  rounded: ["md", "full"],
  spacing: ["unit", "md"],
  themes: { "": { mode: "light" }, dark: { mode: "dark" } },
};
const guide = `---
name: Market
components:
  button:
    backgroundColor: "{colors.primary}"
---

# Market design

Own words stay.
`;
const config = (changes: object = {}) =>
  write("repo-cli.json", JSON.stringify({ design: { ...design, ...changes } }));

describe("DESIGN.md values", () => {
  beforeEach(() => {
    project = mkdtempSync(join(tmpdir(), "design-values-"));
    write("styles/app.css", css);
    write("DESIGN.md", guide);
    config();
  });
  afterEach(() => rmSync(project, { force: true, recursive: true }));

  it("fills marked header blocks with computed values for each theme", async () => {
    const result = await run();
    expect(result.status, result.stderr).toBe(0);
    const text = read();
    expect(text).toContain(`colors:
  # mystudio:design.md:begin id=colors
  background: "#ffffff"
  primary: "#111111"
  background-dark: "#0b111b"
  primary-dark: "#eeeeee"
  # mystudio:design.md:end id=colors
`);
    expect(text).toContain("  unit: 4px\n  md: 16px\n");
    expect(text).toContain("  md: 12px\n  full: 9999px\n");
    expect(text).toContain("name: Market\ncomponents:\n");
    expect(text.endsWith("---\n\n# Market design\n\nOwn words stay.\n")).toBe(true);
  });

  it("reports drift without writing, and keeps hand-written entries beside a block", async () => {
    expect((await run("--check")).status).toBe(1);
    expect((await run("--dry-run")).stdout).toContain("background-dark");
    expect(read()).toBe(guide);
    await run();
    write("DESIGN.md", read().replace("colors:\n", 'colors:\n  own: "#123456"\n'));
    expect((await run("--check")).status).toBe(0);
    write("DESIGN.md", read().replace('background: "#ffffff"', 'background: "#000000"'));
    expect((await run("--check")).status).toBe(1);
    expect((await run()).status).toBe(0);
    expect(read()).toContain('own: "#123456"');
    write("styles/app.css", css.replace("#ffffff", "#fafafa"));
    expect((await run("--check")).status).toBe(1);
  });

  it("reads several stylesheets and themes written against the root element", () => {
    write(
      "styles/portfolio.css",
      ':root[data-portfolio-theme="studio"] { --background: #090f1a; }\n',
    );
    config({
      css: ["styles/app.css", "styles/portfolio.css"],
      themes: {
        "": { mode: "light" },
        portfolio: { mode: "light", "portfolio-theme": "studio" },
      },
    });
    const result = spawn();
    expect(result.status, result.stderr).toBe(0);
    expect(read()).toContain('background-portfolio: "#090f1a"');
    expect(read()).toContain('background: "#ffffff"');
  });

  it.each([
    ["a token missing from the CSS", () => config({ colors: ["nothing"] }), "--nothing"],
    [
      "a name that is also written by hand",
      () =>
        write(
          "DESIGN.md",
          guide.replace("components:", 'colors:\n  background: "#000"\ncomponents:'),
        ),
      "background",
    ],
    [
      "a reference to a name that does not exist",
      () => write("DESIGN.md", guide.replace("colors.primary", "colors.ink")),
      "colors.ink",
    ],
    ["a missing header", () => write("DESIGN.md", "# Market design\n"), "header"],
    [
      "a broken marker",
      () =>
        write(
          "DESIGN.md",
          guide.replace(
            "components:",
            "colors:\n  # mystudio:design.md:begin id=colors\ncomponents:",
          ),
        ),
      "no end marker",
    ],
    ["missing settings", () => write("repo-cli.json", "{}"), "design"],
  ])("stops without writing on %s", async (_name, arrange, message) => {
    arrange();
    const before = read();
    const result = await run();
    expect(result.status).toBe(2);
    expect(result.stderr).toContain(message);
    expect(read()).toBe(before);
  });
});
