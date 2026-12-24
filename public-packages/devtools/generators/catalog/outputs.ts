import path from "node:path";

import { projectPath } from "../../shared/repository/project.ts";
import { readSettings } from "../../shared/settings.ts";

/** Catalogs that `catalogOutputs` writes outside their package, as package name to file. */
export function catalogOutputs(root: string): Map<string, string> {
  return new Map(
    Object.entries(readSettings(root).catalogOutputs ?? {}).map(([name, file]) => {
      projectPath(root, file);
      if (!file.endsWith(".md")) throw new Error(`Unsafe catalog output for ${name}: ${file}`);
      return [name, path.posix.normalize(file)];
    }),
  );
}

/** Keep relative Markdown links working when a file moves between two project folders. */
export function rebaseLinks(markdown: string, from: string, to: string): string {
  return markdown.replace(/\]\((?![a-z][a-z\d+.-]*:|[#/])([^)\s#]+)/gi, (_link, target: string) => {
    const moved = path.posix.relative(to, path.posix.join(from, target)) || ".";
    return `](${moved}${target.endsWith("/") ? "/" : ""}`;
  });
}
