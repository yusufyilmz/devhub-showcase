import { spawn, spawnSync } from "node:child_process";
import fs from "node:fs";
import { availableParallelism } from "node:os";
import path from "node:path";
import { stripVTControlCharacters } from "node:util";

import { checkLinks } from "../../checks/links/check.ts";
import { configFile } from "../../shared/configs.ts";
import { type Finding, finding } from "./report.ts";

// Run the installed binaries directly: one format per file through pnpm takes too long.
function installed(root: string, name: string) {
  const bin = path.join(root, "node_modules/.bin", name);
  return fs.existsSync(bin) ? bin : undefined;
}

// A notice, not a finding: a project may choose not to use one of these tools.
function skip(name: string): Finding[] {
  console.error(`${name} is not installed; its check was skipped.`);
  return [];
}

/** Format through stdin, because Biome configurations commonly ignore `.agents`. */
function formatted(bin: string, root: string, content: string) {
  return new Promise<string | undefined>((resolve) => {
    const child = spawn(bin, ["format", "--stdin-file-path=doc.md"], { cwd: root });
    let output = "";
    child.stdout.setEncoding("utf8").on("data", (chunk) => {
      output += chunk;
    });
    child.stderr.resume();
    child.stdin.on("error", () => {});
    child.on("error", () => resolve(undefined));
    child.on("close", (code) => resolve(code === 0 ? output : undefined));
    child.stdin.end(content);
  });
}

async function formatAll(bin: string, root: string, files: string[]) {
  const results: { content: string; file: string; next?: string }[] = [];
  let cursor = 0;
  async function next(): Promise<void> {
    const file = files[cursor++];
    if (!file) return;
    const content = fs.readFileSync(path.join(root, file), "utf8");
    results.push({ content, file, next: await formatted(bin, root, content) });
    await next();
  }
  await Promise.all(Array.from({ length: availableParallelism() }, next));
  return results;
}

async function formatFindings(root: string, files: string[]) {
  const bin = installed(root, "biome");
  if (!bin) return skip("biome");
  return (await formatAll(bin, root, files))
    .filter(({ content, next }) => next !== content)
    .map(({ file, next }) =>
      next === undefined
        ? finding(file, "format", "Biome could not format this file.", "Run biome on it.")
        : { ...finding(file, "format", "Not formatted.", "Run with --fix."), fixable: true },
    );
}

function lint(bin: string, root: string, files: string[], fix = false) {
  const config = configFile(".markdownlint-cli2.jsonc", root);
  const args = ["--config", config, ...(fix ? ["--fix"] : []), "--no-globs"];
  return spawnSync(bin, [...args, ...files.map((file) => `:${file}`)], {
    cwd: root,
    encoding: "utf8",
    maxBuffer: 16 * 1024 * 1024,
  });
}

function lintFindings(root: string, files: string[]): Finding[] {
  const bin = installed(root, "markdownlint-cli2");
  if (!bin) return skip("markdownlint-cli2");
  const result = lint(bin, root, files);
  const issues = stripVTControlCharacters(`${result.stdout}\n${result.stderr}`)
    .split("\n")
    .flatMap((line) => {
      const match =
        /^(.+?):(\d+)(?::\d+)? (?:error |warning )?(MD\d+)\/\S+ (.*?)(?: https?:\/\/\S+)?$/.exec(
          line,
        );
      if (!match) return [];
      const [, file = "", number, rule = "", message = ""] = match;
      return [finding(file, rule, message, "Run with --fix.", Number(number))];
    });
  if (result.status !== 0 && !issues.length)
    return [finding(".", "lint", "markdownlint-cli2 failed.", "Run pnpm lint:docs.")];
  return issues;
}

async function externalFindings(root: string, files: string[]) {
  const issues = await checkLinks({ paths: files.map((file) => `./${file}`), root });
  return issues
    .filter((issue) => issue.rule === "external-link")
    .map((issue) =>
      finding(issue.file, issue.rule, issue.message, "Update or remove the URL.", issue.line),
    );
}

/** Formatting, lint and, on request, external links. */
export async function checkMarkdown(root: string, files: string[], external = false) {
  if (!files.length) return [];
  return [
    ...(await formatFindings(root, files)),
    ...lintFindings(root, files),
    ...(external ? await externalFindings(root, files) : []),
  ];
}

/** Returns the files a fix changes, or would change in a preview. */
export async function fixMarkdown(root: string, files: string[], preview: boolean) {
  if (!files.length) return [];
  const linter = installed(root, "markdownlint-cli2");
  const formatter = installed(root, "biome");
  const changed = new Set<string>();
  if (preview && linter) for (const issue of lintFindings(root, files)) changed.add(issue.path);
  const read = () => files.map((file) => fs.readFileSync(path.join(root, file), "utf8"));
  const before = read();
  if (!preview && linter) lint(linter, root, files, true);
  if (formatter) {
    for (const { content, file, next } of await formatAll(formatter, root, files)) {
      if (next === undefined || next === content) continue;
      changed.add(file);
      if (!preview) fs.writeFileSync(path.join(root, file), next);
    }
  }
  read().forEach((content, index) => {
    if (content !== before[index]) changed.add(files[index] ?? "");
  });
  return [...changed].sort();
}
