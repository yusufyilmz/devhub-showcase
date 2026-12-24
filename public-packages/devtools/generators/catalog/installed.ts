import fs from "node:fs";
import path from "node:path";

import { readSettings } from "../../shared/settings.ts";
import { type CatalogResult, isWorkspacePackage, safePath } from "./catalogs.ts";

interface CatalogTarget {
  marker: string;
  /** File to write, relative to the project root. */
  output: string;
  package: string;
}

/** Catalogs that belong to a shared skill, by skill name. Each sits inside its skill's folder. */
export const skillCatalogs: Readonly<Record<string, CatalogTarget>> = {
  "using-mystudio-services": {
    marker: "service-catalog",
    output: ".agents/skills/using-mystudio-services/references/CATALOG.md",
    package: "@mystudio/services",
  },
  "using-mystudio-ui": {
    marker: "component-catalog",
    output: ".agents/skills/using-mystudio-ui/references/CATALOG.md",
    package: "@mystudio/ui",
  },
};

const localStorybook = "http://localhost:6006/";

interface InstalledManifest {
  repository?: { directory?: string; url?: string };
  /** The hosted build, using Storybook's package composition field. */
  storybook?: { url?: string };
  version: string;
}

/** Find the only marked block, or explain how to add one. */
function markedBlock(content: string, file: string, marker: string) {
  const begin = `<!-- BEGIN:${marker} -->`;
  const end = `<!-- END:${marker} -->`;
  const start = content.indexOf(begin);
  const stop = content.indexOf(end);
  if (
    start === -1 ||
    stop < start ||
    start !== content.lastIndexOf(begin) ||
    stop !== content.lastIndexOf(end)
  )
    throw new Error(
      `${file} needs one ${begin} line followed by one ${end} line around its catalog. Nothing was changed.`,
    );
  return {
    after: content.slice(stop + end.length),
    before: content.slice(0, start),
    begin,
    body: content.slice(start + begin.length, stop).trim(),
    end,
  };
}

/** Point links at the hosted source and stories, since the package ships neither. */
function portableLinks(body: string, { repository, storybook }: InstalledManifest) {
  const source = repository?.url?.replace(/^git\+/, "").replace(/\.git$/, "");
  return body.replace(/\]\(([^)\s]+)\)/g, (link, target: string) => {
    if (storybook?.url && target.startsWith(localStorybook))
      return `](${storybook.url.replace(/\/?$/, "/")}${target.slice(localStorybook.length)})`;
    if (!source || /^(?:#|\/|[a-z][a-z\d+.-]*:)/i.test(target)) return link;
    return `](${source}/blob/HEAD/${path.posix.join(repository?.directory ?? "", target)})`;
  });
}

function installedDirectory(root: string, name: string) {
  const host = path.dirname(readSettings(root).hostManifest ?? "package.json");
  const directory = [root, path.join(root, host)]
    .map((base) => path.join(base, "node_modules", name))
    .find((candidate) => fs.existsSync(path.join(candidate, "package.json")));
  if (!directory)
    throw new Error(`Install ${name} or add it to the workspace before generating its catalog.`);
  return directory;
}

/** Copy the catalog of an npm dependency into a file of the host. */
export function generateInstalledCatalog(
  directory: string,
  { marker, output, package: name }: CatalogTarget,
  check = false,
): CatalogResult {
  const root = fs.realpathSync(directory);
  const source = installedDirectory(root, name);
  const manifest = JSON.parse(
    fs.readFileSync(path.join(source, "package.json"), "utf8"),
  ) as InstalledManifest;
  const release = `${name}@${manifest.version}`;
  const catalog = path.join(source, "CATALOG.md");
  if (!fs.existsSync(catalog))
    throw new Error(`${release} does not include a catalog. Update to a newer version.`);
  const { begin, body, end } = markedBlock(
    fs.readFileSync(catalog, "utf8").replace(/\r\n/g, "\n"),
    `${release}/CATALOG.md`,
    marker,
  );
  const block = `${begin}\n\nGenerated from \`${release}\`. Edits inside this block are replaced.\n\n${portableLinks(body, manifest)}\n\n${end}`;

  const target = path.join(root, output);
  const folder = path.dirname(target);
  if (!check) fs.mkdirSync(folder, { recursive: true });
  // A dry run can come before the skill's folder exists.
  if (fs.existsSync(folder)) safePath(root, target);
  const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : undefined;
  // The component list starts at h3. Without an h2 above it, markdownlint rejects the file.
  const index = /^#{2,} /m.exec(body)?.[0] === "### " ? "## Component index\n\n" : "";
  let next = `# ${name} catalog\n\n${index}${block}\n`;
  if (current !== undefined) {
    const { after, before } = markedBlock(current, output, marker);
    next = `${before}${block}${after}`;
  }
  const stale = current === next ? [] : [output];
  if (!check && stale.length) fs.writeFileSync(target, next);
  return { changed: check ? [] : stale, packages: [name], stale };
}

/** Refresh the catalogs of installed shared skills. Workspace packages write their own. */
export function generateSkillCatalogs(directory: string, check = false): CatalogResult {
  const result: CatalogResult = { changed: [], packages: [], stale: [] };
  for (const target of Object.values(skillCatalogs)) {
    if (!fs.existsSync(path.join(directory, target.output))) continue;
    if (isWorkspacePackage(directory, target.package)) continue;
    const { changed, packages, stale } = generateInstalledCatalog(directory, target, check);
    result.changed.push(...changed);
    result.packages.push(...packages);
    result.stale.push(...stale);
  }
  return result;
}
