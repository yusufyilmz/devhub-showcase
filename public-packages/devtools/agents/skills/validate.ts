import fs from "node:fs";
import path from "node:path";

import { resolveLocalLinkPath, validateLocalLinks } from "../../checks/links/markdown-links.ts";
import { checkFilters, workspaces } from "./commands.ts";
import { discover, policy } from "./discover.ts";
import { fieldIssues } from "./fields.ts";
import { type Header, parseHeader } from "./frontmatter.ts";
import { checkInstructions } from "./instructions.ts";
import { type Finding, finding, sortFindings, warning } from "./report.ts";

export interface SkillFile {
  body: string;
  content: string;
  entry: boolean;
  header?: Header;
  offset: number;
  path: string;
}

function checkHeader(file: SkillFile, names: Map<string, string>, findings: Finding[]) {
  const header = parseHeader(file.content);
  if (!header.fields) {
    findings.push(finding(file.path, "yaml", "Invalid frontmatter.", header.error, header.line));
    return;
  }
  file.header = header;
  file.body = file.content.slice(header.bodyStart);
  file.offset = file.content.slice(0, header.bodyStart).split("\n").length - 1;
  const name = header.fields.get("name");
  for (const [rule, suggestion] of fieldIssues(
    header.fields,
    path.basename(path.dirname(file.path)),
  )) {
    const key = rule === "folder" ? "name" : rule;
    const line = file.content.split("\n").findIndex((value) => value.startsWith(`${key}:`)) + 1;
    findings.push(finding(file.path, rule, `Invalid ${key}.`, suggestion, line || 2));
  }
  if (typeof name !== "string") return;
  const previous = names.get(name);
  if (previous)
    findings.push({
      ...finding(
        file.path,
        "duplicate",
        "Duplicate skill name.",
        "Give each folder and skill a unique name.",
        2,
      ),
      relatedPath: previous,
    });
  else names.set(name, file.path);
}
function size(file: SkillFile, findings: Finding[]) {
  const lines = file.content.split("\n").length - Number(file.content.endsWith("\n"));
  const bytes = Buffer.byteLength(file.content);
  const limit = file.entry && lines <= 800 ? 500 : 800;
  const suggestion = "Move specialized material into linked references.";
  if (lines > limit)
    findings.push(warning(file.path, "lines", `${lines} lines exceed ${limit}.`, suggestion));
  // The lookup hook in .agents/hooks blocks whole-file reads above the same size.
  if (bytes > 8000)
    findings.push(warning(file.path, "bytes", `${bytes} bytes exceed 8,000.`, suggestion));
}

export function validateSkills(
  rootDir: string,
  overlay = new Map<string, string>(),
  owners?: ReadonlySet<string>,
) {
  const root = fs.realpathSync(rootDir);
  const settings = policy(root);
  const inventory = discover(root, settings);
  const selected = (file: string) => !owners || owners.has(file.split("/")[2] ?? "");
  const findings = inventory.findings.filter(
    (issue) => !owners || ["root", "empty"].includes(issue.rule) || selected(issue.path),
  );
  const names = new Map<string, string>();
  const known = workspaces(root);
  const files: SkillFile[] = [];
  const read = (file: string) => overlay.get(file) ?? fs.readFileSync(file, "utf8");
  for (const absolute of inventory.files) {
    const relative = path.relative(root, absolute).split(path.sep).join("/");
    if (!selected(relative) && !inventory.entries.has(absolute)) continue;
    const content = read(absolute);
    const file: SkillFile = {
      body: content,
      content,
      entry: inventory.entries.has(absolute),
      offset: 0,
      path: relative,
    };
    if (file.entry) {
      const issues: Finding[] = [];
      checkHeader(file, names, issues);
      findings.push(
        ...issues.filter(
          (issue) =>
            selected(relative) || (issue.rule === "duplicate" && selected(issue.relatedPath ?? "")),
        ),
      );
    }
    if (!selected(relative)) continue;
    files.push(file);
    size(file, findings);
    findings.push(
      ...checkInstructions(root, relative, file.body, file.offset, settings.retiredPackages ?? {}),
      ...checkFilters(root, relative, file.body, known, file.offset),
    );
  }
  for (const issue of validateLocalLinks(
    files.map((file) => path.join(root, file.path)),
    root,
    overlay,
  )) {
    const url = issue.url ?? "";
    const target = resolveLocalLinkPath(root, path.join(root, issue.file), url);
    // Keep diagnostics independent of absolute paths, fragments and query strings.
    const reason = issue.message
      .slice(url.length + 2)
      .replace(
        /^Heading\/HTML anchor #.* does not exist$/,
        "Heading or HTML anchor does not exist",
      );
    const diagnostic = finding(
      issue.file,
      issue.rule,
      reason,
      "Correct the local path or heading.",
      issue.line,
    );
    if (target?.startsWith(root + path.sep) && !url.startsWith(root))
      diagnostic.relatedPath = path.relative(root, target).split(path.sep).join("/");
    findings.push(diagnostic);
  }
  return {
    entries: files.filter((file) => file.entry).length,
    files,
    findings: sortFindings(findings),
    root,
  };
}
export type Validation = ReturnType<typeof validateSkills>;
