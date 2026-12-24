import fs from "node:fs";
import path from "node:path";

import { readSettings } from "../../shared/settings.ts";
import { type CatalogResult, safePath } from "./catalogs.ts";

const output = "UI-CATALOG.md";
const begin = "<!-- BEGIN:component-catalog -->";
const end = "<!-- END:component-catalog -->";
const localStorybook = "http://localhost:6006/";

interface InstalledManifest {
  repository?: { directory?: string; url?: string };
  /** The hosted build, using Storybook's package composition field. */
  storybook?: { url?: string };
  version: string;
}

/** Find the only marked block, or explain how to add one. */
function markedBlock(content: string, file: string) {
  const start = content.indexOf(begin);
  const stop = content.indexOf(end);
  if (
    start === -1 ||
    stop < start ||
    start !== content.lastIndexOf(begin) ||
    stop !== content.lastIndexOf(end)
  )
    throw new Error(
      `${file} needs one ${begin} line followed by one ${end} line around its component list. Nothing was changed.`,
    );
  return {
    after: content.slice(stop + end.length),
    before: content.slice(0, start),
    body: content.slice(start + begin.length, stop).trim(),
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

/** Copy the component list of an npm dependency into the host's UI-CATALOG.md. */
export function generateInstalledCatalog(
  directory: string,
  name: string,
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
    throw new Error(`${release} does not include a component catalog. Update to a newer version.`);
  const { body } = markedBlock(
    fs.readFileSync(catalog, "utf8").replace(/\r\n/g, "\n"),
    `${release}/CATALOG.md`,
  );
  const block = `${begin}\n\nGenerated from \`${release}\`. Edits inside this block are replaced.\n\n${portableLinks(body, manifest)}\n\n${end}`;

  const target = path.join(root, output);
  safePath(root, target);
  const current = fs.existsSync(target) ? fs.readFileSync(target, "utf8") : undefined;
  let next = `# ${name} catalog\n\n${block}\n`;
  if (current !== undefined) {
    const { after, before } = markedBlock(current, output);
    next = `${before}${block}${after}`;
  }
  const stale = current === next ? [] : [output];
  if (!check && stale.length) fs.writeFileSync(target, next);
  return { changed: check ? [] : stale, packages: [name], stale };
}
