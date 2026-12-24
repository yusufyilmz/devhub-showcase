import fs from "node:fs";
import path from "node:path";

import { skillRoot } from "./discover.ts";
import { type Finding, finding } from "./report.ts";

const placeholder = /\b(?:TODO|FIXME|TBD)\b|<INSERT_[A-Z_]+>|\{\{(?:TODO|PLACEHOLDER)[^}]*\}\}/;
const example =
  /^\s*(?:>|(?:example|(?:the old |an? )example|historical|previously|migration|migrate from|avoid|do not (?:use|import|run))\b)/i;

/** Retain executable snippets, but skip prose examples, comments and quoted instructions. */
export function* instructions(content: string, includeExamples = false) {
  let fence: string | undefined;
  let active = true;
  const lines = content
    .replace(/<!--[\s\S]*?-->/g, (value) => value.replace(/[^\n]/g, " "))
    .split(/\r?\n/);
  for (const [index, line] of lines.entries()) {
    const marker = /^\s*(`{3,}|~{3,})(\S*)/.exec(line);
    if (marker) {
      if (!fence) {
        fence = marker[1];
        active = /^(?:sh|bash|zsh|shell|js|ts|jsx|tsx|javascript|typescript|console)$/.test(
          marker[2] ?? "",
        );
      } else if (marker[1]?.startsWith(fence)) {
        fence = undefined;
        active = true;
      }
      continue;
    }
    const quoted = example.test(line);
    if (active && (includeExamples || !quoted) && !(fence && /^\s*(?:#|\/\/|echo\s)/.test(line)))
      yield { code: Boolean(fence), index, line, quoted };
  }
}

export function resources(line: string) {
  const paths = new Set<string>();
  const command =
    /(?:^|[\s`$])(?:node|bash|sh|python3?|tsx|deno run)\s+(?:--(?:test|watch|check)\s+)*(?:"([^"]+)"|'([^']+)'|([^\s`'";|]+))/g;
  for (const match of line.matchAll(command)) {
    const file = match[1] ?? match[2] ?? match[3] ?? "";
    if (file.includes("/") || /\.(?:m?[jt]s|cjs|sh|py)$/.test(file)) paths.add(file);
  }
  for (const match of line.matchAll(
    /(?:^|\b(?:use|run|read|copy|load|open|render)\s+)`((?:\.\/)?(?:scripts|templates)\/[^`]+\.\w+)`/gi,
  )) {
    if (match[1]) paths.add(match[1]);
  }
  return [...paths].filter((file) => !/[<>{}$*?[\]~]/.test(file));
}

export function resourceTarget(root: string, relative: string, resource: string) {
  if (!relative.startsWith(`${skillRoot}/`))
    return path.resolve(root, resource.startsWith("../") ? path.dirname(relative) : ".", resource);
  const owner = relative.split("/")[2] ?? "";
  const local =
    /^(?:\.\/)?(?:scripts|templates|assets)\//.test(resource) || resource.startsWith("../");
  return path.resolve(root, local ? path.join(skillRoot, owner) : ".", resource);
}
export function validResource(root: string, target: string) {
  if (!target.startsWith(root + path.sep)) return false;
  let current = root;
  for (const name of path.relative(root, target).split(path.sep)) {
    current = path.join(current, name);
    const item = fs.lstatSync(current, { throwIfNoEntry: false });
    if (!item || item.isSymbolicLink()) return false;
  }
  return fs.statSync(target).isFile();
}

function usesPackage(line: string, name: string) {
  if (!line.includes(name)) return false;
  const escaped = RegExp.escape(name);
  return new RegExp(
    String.raw`(?:\b(?:import|require|(?:import|export)\s+[^\x60;]*?\s+from)\s*[(]?\s*["']|\b(?:pnpm|npm|yarn|npx)\s+[^\x60]*?)` +
      escaped +
      String.raw`(?=[/'"\s\x60@]|$)`,
  ).test(line);
}
export function checkInstructions(
  root: string,
  relative: string,
  body: string,
  offset: number,
  retired: Record<string, string>,
) {
  const findings: Finding[] = [];
  for (const { line, index, code } of instructions(body)) {
    const number = index + 1 + offset;
    if (!code && placeholder.test(line.replace(/`[^`]*`|"[^"]*"|'[^']*'/g, ""))) {
      findings.push(
        finding(
          relative,
          "placeholder",
          "Unresolved instruction.",
          "Complete the instruction or mark it as an example.",
          number,
        ),
      );
    }
    for (const file of resources(line)) {
      const target = resourceTarget(root, relative, file);
      if (!validResource(root, target))
        findings.push({
          ...finding(
            relative,
            "resource",
            "Missing or unsafe helper path.",
            "Point to an existing project script or template.",
            number,
          ),
          relatedPath: target.startsWith(root + path.sep) ? path.relative(root, target) : undefined,
        });
    }
    for (const [name, replacement] of Object.entries(retired)) {
      if (usesPackage(line, name))
        findings.push(
          finding(
            relative,
            "retired",
            "Retired package in use.",
            `Use ${replacement} instead.`,
            number,
          ),
        );
    }
  }
  return findings;
}
