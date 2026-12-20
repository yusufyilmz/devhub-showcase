import { execFileSync } from "node:child_process";
import fs from "node:fs";
import path from "node:path";

import { extractLinks, resolveLocalLinkPath } from "../../links/markdown-links.ts";
import { logError, logInfo } from "../../shared/logger/log.ts";

function markdownFiles(root: string): string[] {
  const files = execFileSync(
    "git",
    ["ls-files", "-z", "--cached", "--others", "--exclude-standard", "--", "*.md", "*.mdx"],
    { cwd: root, encoding: "utf8" },
  );
  return [...new Set(files.split("\0").filter(Boolean))]
    .map((file) => path.resolve(root, file))
    .filter((file) => fs.lstatSync(file, { throwIfNoEntry: false })?.isFile())
    .filter((file) => fs.realpathSync(file) === file);
}

function unlinkedDocs(root: string): string[] {
  const files = markdownFiles(root);
  const unlinked = new Set(
    files.filter((file) =>
      path.relative(root, path.dirname(file)).split(path.sep).includes("docs"),
    ),
  );
  for (const file of files) {
    for (const { url } of extractLinks(fs.readFileSync(file, "utf8"))) {
      const target = resolveLocalLinkPath(root, file, url);
      if (!target || target === file) continue;
      unlinked.delete(target);
      // GitHub shows a directory's README when opened through a directory link.
      const index = path.join(target, "README.md");
      if (index !== file) unlinked.delete(index);
    }
  }
  return [...unlinked].map((file) => path.relative(root, file).split(path.sep).join("/")).sort();
}

export function checkDocs(root: string) {
  const docs = unlinkedDocs(fs.realpathSync(root));
  if (docs.length === 0) {
    logInfo("No unlinked docs found.");
  } else {
    logError(`Found ${docs.length} unlinked doc(s):`);
    for (const file of docs) logError(file);
    if (!process.exitCode) process.exitCode = 1;
  }
}
