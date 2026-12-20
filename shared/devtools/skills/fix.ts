import { randomUUID } from "node:crypto";
import fs from "node:fs";
import path from "node:path";
import { isDeepStrictEqual } from "node:util";

import { parseHeader } from "./frontmatter.ts";
import { type SkillFile, type Validation, validateSkills } from "./validate.ts";

function propose(file: SkillFile) {
  const header = file.header;
  if (!header) return file.content;
  const { document, fields, newline, start, end } = header;
  if (document.warnings.length || /\r?\n/.test(file.content.slice(0, end).split(newline).join("")))
    throw new Error("Ambiguous frontmatter");
  const yaml = document.toString({ lineWidth: 0 }).replaceAll("\n", newline);
  const next = file.content.slice(0, start) + yaml + file.content.slice(end);
  const parsed = parseHeader(next);
  if (
    !parsed.fields ||
    !isDeepStrictEqual(parsed.fields, fields) ||
    next.slice(parsed.bodyStart) !== file.body
  )
    throw new Error("Frontmatter changed meaning");
  return next;
}

function unchanged(file: string, original: string) {
  const stat = fs.lstatSync(file);
  if (
    !stat.isFile() ||
    fs.realpathSync(file) !== file ||
    !fs.readFileSync(file).equals(Buffer.from(original))
  )
    throw new Error("Unsafe or changed file");
  return stat;
}

function replace(file: string, original: string, content: string) {
  const stat = unchanged(file, original);
  const temp = `${file}.${randomUUID()}.tmp`;
  const fd = fs.openSync(temp, "wx", 0o600);
  try {
    try {
      fs.writeFileSync(fd, content);
      fs.fchmodSync(fd, stat.mode & 0o777);
    } finally {
      fs.closeSync(fd);
    }
    unchanged(file, original);
    fs.renameSync(temp, file);
  } finally {
    fs.rmSync(temp, { force: true });
  }
}

export function fixSkills(result: Validation, preview: boolean) {
  const changes = new Map<string, string>();
  const originals = new Map<string, string>();
  if (result.findings.some((issue) => issue.severity === "error")) return { paths: [], result };
  for (const file of result.files) {
    if (!file.entry) continue;
    const next = propose(file);
    if (next === file.content) continue;
    const target = path.join(result.root, file.path);
    changes.set(target, next);
    originals.set(target, file.content);
  }
  // Validate the entire batch before a single replacement, including stale reads.
  for (const [target, original] of originals) unchanged(target, original);
  const checked = validateSkills(result.root, changes);
  if (checked.findings.some((issue) => issue.severity === "error"))
    return { paths: [], result: checked };
  if (!preview)
    for (const [target, content] of changes) replace(target, originals.get(target) ?? "", content);
  const paths = [...changes.keys()].map((file) => path.relative(result.root, file));
  return { paths, result: preview ? checked : validateSkills(result.root) };
}
