import fs from "node:fs";
import path from "node:path";

import { countLookupTokens } from "../../lookup/output.ts";
import { instructions, resources, resourceTarget, validResource } from "./instructions.ts";
import { type Finding, warning } from "./report.ts";
import type { SkillFile, Validation } from "./validate.ts";

interface Location {
  line: number;
  path: string;
}
interface Trigger extends Location {
  terms: Set<string>;
}

const boilerplate = new Set(
  "when use used using with from this that into your should skills skill repository project work working tasks asked before after".split(
    " ",
  ),
);

function terms(description: string) {
  const words = description.toLowerCase().match(/[\p{L}\p{N}]{4,}/gu) ?? [];
  return new Set(words.filter((word) => !boilerplate.has(word)));
}

function compareTrigger(file: SkillFile, seen: Trigger[], findings: Finding[]) {
  const description = file.header?.fields.get("description");
  if (typeof description !== "string") return;
  const words = terms(description);
  const line = file.content.split("\n").findIndex((l) => l.startsWith("description:")) + 1 || 2;
  if (words.size < 3 || /workflow and reference notes\.$/.test(description)) {
    findings.push(
      warning(
        file.path,
        "trigger",
        "Trigger lacks specific terms.",
        "Describe the task, object and when to choose it.",
        line,
      ),
    );
  }
  for (const other of seen) {
    const shared = [...words].filter((word) => other.terms.has(word));
    const score = shared.length / (words.size + other.terms.size - shared.length);
    if (shared.length < 4 || score < 0.35) continue;
    findings.push({
      ...warning(
        file.path,
        "overlap",
        `Similar triggers (${Math.round(score * 100)}%): ${shared.slice(0, 6).join(", ")}.`,
        "Clarify scope with 'Use when …' and an adjacent non-match.",
        line,
      ),
      relatedLine: other.line,
      relatedPath: other.path,
    });
  }
  seen.push({ line, path: file.path, terms: words });
}

function passages(content: string) {
  const result: { text: string; line: number }[] = [];
  let fence: string | undefined;
  let routes = false;
  let paragraph = "";
  let start = 0;
  function flush() {
    const normalized = paragraph
      .toLowerCase()
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
      .replace(/[^\p{L}\p{N}]+/gu, " ")
      .trim();
    if (normalized.length >= 100 && /[.!?]\s+\S/.test(paragraph))
      result.push({ line: start, text: normalized });
    paragraph = "";
  }
  for (const [index, line] of content.split(/\r?\n/).entries()) {
    const mark = /^\s*(`{3,}|~{3,})/.exec(line)?.[1];
    if (mark) {
      flush();
      if (!fence) fence = mark;
      else if (mark.startsWith(fence)) fence = undefined;
      continue;
    }
    if (fence) continue;
    if (/^## /.test(line)) routes = /^## Skill Map/i.test(line);
    if (routes || /^\s*(?:$|[|#>]|<!--)/.test(line)) {
      flush();
      continue;
    }
    if (/^\s*(?:[-*]|\d+\.)\s/.test(line)) flush();
    if (!paragraph) start = index + 1;
    paragraph += ` ${line}`;
  }
  flush();
  return result;
}

function duplicates(result: Validation, findings: Finding[]) {
  const seen = new Map<string, Location>();
  const guide = path.join(result.root, "AGENTS.md");
  if (fs.lstatSync(guide, { throwIfNoEntry: false })?.isFile()) {
    for (const passage of passages(fs.readFileSync(guide, "utf8")))
      seen.set(passage.text, { line: passage.line, path: "AGENTS.md" });
  }
  for (const file of result.files) {
    for (const { text, line } of passages(file.body)) {
      const previous = seen.get(text);
      const number = line + file.offset;
      if (previous) {
        findings.push({
          ...warning(
            file.path,
            "repetition",
            "Repeated instructions.",
            "Keep a single owner and link the common procedure.",
            number,
          ),
          relatedLine: previous.line,
          relatedPath: previous.path,
        });
      } else seen.set(text, { line: number, path: file.path });
    }
  }
}

function reviewReferences(root: string, file: SkillFile, findings: Finding[]) {
  for (const { line, index, quoted } of instructions(file.body, true)) {
    const mentioned = resources(line);
    const candidates = quoted
      ? mentioned
      : [...line.matchAll(/`((?:scripts|templates)\/[\w./ -]+\.\w+)`/g)]
          .map((m) => m[1] ?? "")
          .filter((name) => name && !mentioned.includes(name));
    for (const candidate of new Set(candidates)) {
      const target = resourceTarget(root, file.path, candidate);
      if (validResource(root, target)) continue;
      findings.push({
        ...warning(
          file.path,
          quoted ? "stale-example" : "ambiguous-resource",
          quoted
            ? "Example refers to an unavailable helper."
            : "Unverified script or template reference.",
          "Check the path or clarify the example's context.",
          file.offset + index + 1,
        ),
        relatedPath: target.startsWith(root + path.sep) ? path.relative(root, target) : undefined,
      });
    }
  }
}

export function auditSkills(result: Validation) {
  const findings: Finding[] = [];
  const triggers: Trigger[] = [];
  const entries = result.files
    .filter((file) => file.entry)
    .map((file) => {
      compareTrigger(file, triggers, findings);
      const bodyTokens = countLookupTokens(file.body);
      if (bodyTokens > 5000)
        findings.push(
          warning(
            file.path,
            "tokens",
            `${bodyTokens} body tokens exceed 5,000.`,
            "Link to detailed instructions from the relevant step.",
          ),
        );
      return { bodyTokens, path: file.path, tokens: countLookupTokens(file.content) };
    });
  for (const file of result.files) reviewReferences(result.root, file, findings);
  duplicates(result, findings);
  return {
    encoding: "cl100k_base",
    entries,
    entryTokens: entries.reduce((sum, e) => sum + e.tokens, 0),
    findings,
  };
}
