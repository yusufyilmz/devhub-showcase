import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { parse } from "yaml";

import { renderCommandCatalog } from "../../cli/catalog.ts";
import { renderHbs } from "../../shared/render-hbs.ts";
import {
  workspacePatterns as projectPatterns,
  repoRoot,
} from "../../shared/repository/repository.ts";
import { exportTables } from "./exports.ts";
import { catalogQuery, catalogTitle } from "./guidance.ts";
import { catalogOutputs, rebaseLinks, skillCatalogs } from "./outputs.ts";
import { missingReferences } from "./references.ts";

export type RegistryRenderer = (template: string, registry: unknown, owner: string) => string;
export interface CatalogOptions {
  check?: boolean;
  package?: string;
  renderRegistry?: RegistryRenderer;
  root?: string;
}
export interface CatalogResult {
  changed: string[];
  packages: string[];
  stale: string[];
}
interface Manifest {
  dependencies?: Record<string, string>;
  devDependencies?: Record<string, string>;
  exports?: unknown;
  files?: string[];
  main?: string;
  module?: string;
  name: string;
  optionalDependencies?: Record<string, string>;
  peerDependencies?: Record<string, string>;
  private?: boolean;
  types?: string;
}
interface WorkspacePackage {
  directory: string;
  manifest: Manifest;
  relative: string;
}

const header =
  "<!-- Edit this file freely, except inside BEGIN/END blocks: pnpm generate:catalogs rewrites those. -->\n\n";
const packageTemplatePath = fileURLToPath(new URL("./templates/template.hbs", import.meta.url));

/** Replace the named block, or append it to a file that does not have it yet. */
function setBlock(content: string, marker: string, body: string): string {
  const block = `<!-- BEGIN:${marker} -->\n${body}\n<!-- END:${marker} -->`;
  const pattern = new RegExp(`<!-- BEGIN:${marker} -->[\\s\\S]*?<!-- END:${marker} -->`);
  if (pattern.test(content)) return content.replace(pattern, () => block);
  return body ? `${content.trimEnd()}\n\n${block}\n` : content;
}

/** A chosen query stays. The default one follows a package rename. */
function exampleQuery(name: string, content: string) {
  const [, query, previous] = content.match(/lookup "([^"]+)" --package (\S+)/) ?? [];
  if (!query || (previous !== name && query === previous?.split("/").at(-1)))
    return catalogQuery(name, undefined);
  return query;
}

function lookupBlock(pkg: WorkspacePackage, content: string, cliReadme: string, output?: string) {
  const depth = pkg.relative === "." ? 0 : pkg.relative.split(/[\\/]/).filter(Boolean).length;
  const { exports, main, module, types } = pkg.manifest;
  const rendered = renderHbs(fs.readFileSync(packageTemplatePath, "utf8"), {
    cliReadme: cliReadme
      ? `${"../".repeat(depth)}${cliReadme}#token-bounded-repository-lookup`
      : "",
    lookupCommand: cliReadme ? "pnpm --silent lookup" : "npx --no-install devtools lookup",
    name: pkg.manifest.name,
    publicApi: exports || main || module || types ? "yes" : "",
    query: exampleQuery(pkg.manifest.name, content),
  })
    .replace(/\r\n/g, "\n")
    .trim();
  return output ? rebaseLinks(rendered, pkg.relative, path.posix.dirname(output)) : rendered;
}
function object(value: unknown): value is Record<string, unknown> {
  return value !== null && typeof value === "object" && !Array.isArray(value);
}
function compare(a: string, b: string) {
  return a < b ? -1 : a > b ? 1 : 0;
}
function inside(root: string, candidate: string) {
  const relative = path.relative(root, candidate);
  return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
}
export function safePath(root: string, target: string) {
  if (!inside(root, fs.realpathSync(path.dirname(target))))
    throw new Error(`Unsafe catalog path: ${target}`);
  try {
    if (fs.lstatSync(target).isSymbolicLink())
      throw new Error(`Symlinked catalog input/output: ${target}`);
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
}
function workspaceDocument(root: string): Record<string, unknown> {
  if (!fs.existsSync(path.join(root, "pnpm-workspace.yaml"))) {
    const pkg = JSON.parse(fs.readFileSync(path.join(root, "package.json"), "utf8"));
    return { packages: pkg.workspaces ? projectPatterns(root) : ["."] };
  }
  const raw: unknown = parse(fs.readFileSync(path.join(root, "pnpm-workspace.yaml"), "utf8"));
  if (!object(raw)) throw new Error("pnpm-workspace.yaml must be a mapping");
  return raw;
}
function workspacePatterns(document: Record<string, unknown>): string[] {
  if (
    !Array.isArray(document.packages) ||
    !document.packages.every((pattern) => typeof pattern === "string")
  )
    throw new Error("Workspace packages must be a list of glob patterns");
  return document.packages;
}
function catalogTable(value: unknown, label: string): Record<string, string> {
  if (!object(value)) throw new Error(`${label} must be a map of package names to versions`);
  const table: Record<string, string> = {};
  for (const [name, version] of Object.entries(value)) {
    if (typeof version !== "string" || version.length === 0)
      throw new Error(`${label}.${name} must be a version string`);
    table[name] = version;
  }
  return table;
}
function workspaceCatalogs(
  document: Record<string, unknown>,
): Record<string, Record<string, string>> {
  const catalogs: Record<string, Record<string, string>> = {};
  if (document.catalog != null) catalogs[""] = catalogTable(document.catalog, "catalog");
  if (document.catalogs == null) return catalogs;
  if (!object(document.catalogs)) throw new Error("catalogs must be a map of named catalogs");
  for (const [name, table] of Object.entries(document.catalogs))
    catalogs[name] = catalogTable(table, `catalogs.${name}`);
  return catalogs;
}
function globManifests(root: string, pattern: string): string[] {
  if (path.isAbsolute(pattern) || pattern.split(/[\\/]/).includes(".."))
    throw new Error(`Unsafe workspace pattern: ${pattern}`);
  return fs.globSync(`${pattern.replace(/\/$/, "")}/package.json`, { cwd: root }).sort(compare);
}
function discover(root: string, patterns: string[]): WorkspacePackage[] {
  const excluded = new Set(
    patterns
      .filter((pattern) => pattern.startsWith("!"))
      .flatMap((pattern) => globManifests(root, pattern.slice(1))),
  );
  const manifests = [
    ...new Set(
      patterns
        .filter((pattern) => !pattern.startsWith("!"))
        .flatMap((pattern) => globManifests(root, pattern)),
    ),
  ]
    .filter((file) => !excluded.has(file))
    .sort(compare);
  const names = new Set<string>();
  return manifests.map((file) => {
    const target = path.join(root, file);
    safePath(root, target);
    const manifest = JSON.parse(fs.readFileSync(target, "utf8")) as Manifest;
    if (typeof manifest.name !== "string" || names.has(manifest.name))
      throw new Error(`Missing or duplicate package name: ${file}`);
    names.add(manifest.name);
    return {
      directory: path.dirname(target),
      manifest,
      relative: path.dirname(file).replaceAll(path.sep, "/"),
    };
  });
}
function validateExportTarget(target: unknown): void {
  if (target === null || typeof target === "string") return;
  if (!object(target) && !Array.isArray(target))
    throw new Error("Export targets must be strings, conditions, arrays or null");
  for (const value of Object.values(target)) validateExportTarget(value);
}
function validateDependency(
  name: string,
  specifier: string,
  catalogs: Record<string, Record<string, string>>,
  pkg: string,
): void {
  if (!specifier.startsWith("catalog:")) return;
  const catalogName = specifier.slice("catalog:".length);
  const catalog = catalogs[catalogName];
  if (!catalog)
    throw new Error(
      `Unknown workspace catalog "${catalogName === "" ? "default" : catalogName}" for ${name} in ${pkg}`,
    );
  const version = catalog[name];
  if (!version) throw new Error(`Workspace catalog entry missing for ${name} in ${pkg}`);
}
function validateManifest(
  manifest: Manifest,
  catalogs: Record<string, Record<string, string>>,
): void {
  if (manifest.exports !== undefined) validateExportTarget(manifest.exports);
  const groups = [
    "dependencies",
    "devDependencies",
    "peerDependencies",
    "optionalDependencies",
  ] as const;
  for (const group of groups)
    for (const [name, specifier] of Object.entries(manifest[group] ?? {}))
      validateDependency(name, specifier, catalogs, manifest.name);
}
function renderCatalog(
  root: string,
  pkg: WorkspacePackage,
  cliReadme: string,
  renderRegistry?: RegistryRenderer,
  output?: string,
) {
  const catalogPath = output ? path.join(root, output) : path.join(pkg.directory, "CATALOG.md");
  safePath(root, catalogPath);
  const existing = fs.existsSync(catalogPath)
    ? fs.readFileSync(catalogPath, "utf8").replace(/\r\n/g, "\n")
    : undefined;
  const authored = existing?.replace(/^<!-- (?:Generated|Edit this file)[\s\S]*?-->\n+/, "");
  const title = catalogTitle(pkg.manifest.name, existing);
  let content = authored?.replace(/^# .+$/m, () => `# ${title}`) ?? `# ${title}\n`;

  const lookup = lookupBlock(pkg, content, cliReadme, output);
  content = content.includes("<!-- BEGIN:catalog-lookup -->")
    ? content.replace(
        /<!-- BEGIN:catalog-lookup -->[\s\S]*?<!-- END:catalog-lookup -->/,
        () => lookup,
      )
    : content.replace(/^# .+$/m, (heading) => `${heading}\n\n${lookup}`);

  if (pkg.manifest.name === "@mystudio/devtools")
    content = setBlock(content, "catalog-commands", `\n${renderCommandCatalog().trim()}\n`);

  content = content.replace(
    /<!-- BEGIN:registry:([\w-]+) -->[\s\S]*?<!-- END:registry:\1 -->/g,
    (_block, id: string) => {
      if (!renderRegistry) throw new Error(`No registry renderer configured for ${pkg.relative}`);
      const registryPath = path.join(pkg.directory, "registry.json");
      safePath(pkg.directory, registryPath);
      const registry = fs.existsSync(registryPath)
        ? JSON.parse(fs.readFileSync(registryPath, "utf8"))
        : undefined;
      const value = renderRegistry(`<!-- registry:${id} -->`, registry, pkg.manifest.name);
      return `<!-- BEGIN:registry:${id} -->\n${value}\n<!-- END:registry:${id} -->`;
    },
  );

  const marker =
    Object.values(skillCatalogs).find((entry) => entry.package === pkg.manifest.name)?.marker ??
    "catalog-exports";
  const prefix = output ? path.posix.relative(path.posix.dirname(output), pkg.relative) : "";
  const tables = exportTables(
    pkg.directory,
    pkg.manifest.name,
    pkg.manifest.exports,
    prefix && `${prefix}/`,
  );
  // A shared skill's file has its own heading above the block, and installed copies add one.
  const heading = marker === "catalog-exports" ? "## Exports\n\n" : "";
  content = setBlock(content, marker, tables ? `\n${heading}${tables}\n` : "");

  const missing = missingReferences(content, pkg);
  if (missing.length)
    throw new Error(
      `${path.relative(root, catalogPath)} names missing exports or files: ${missing.join(", ")}`,
    );
  return { catalogPath, rendered: `${header}${content.trimEnd()}\n` };
}
function same(file: string, content: string) {
  return fs.existsSync(file) && fs.readFileSync(file, "utf8") === content;
}

// Keep a reserved workspace empty until it has source files or a public entry.
function isPlaceholder({ directory, manifest }: WorkspacePackage) {
  return (
    manifest.private === true &&
    Array.isArray(manifest.files) &&
    manifest.files.length === 0 &&
    !manifest.exports &&
    !manifest.main &&
    fs
      .readdirSync(directory)
      .every((file) => ["package.json", "node_modules", ".turbo", ".DS_Store"].includes(file))
  );
}

export function isWorkspacePackage(directory: string, name: string) {
  const root = fs.realpathSync(directory);
  return discover(root, workspacePatterns(workspaceDocument(root))).some(
    (pkg) => pkg.manifest.name === name,
  );
}

/** All plans are validated before writing. Check mode never creates or changes files. */
export function generateCatalogs(options: CatalogOptions = {}): CatalogResult {
  const root = fs.realpathSync(options.root ?? repoRoot);
  const document = workspaceDocument(root);
  const catalogs = workspaceCatalogs(document);
  const workspaces = discover(root, workspacePatterns(document));
  const cli = workspaces.find((pkg) => pkg.manifest.name === "@mystudio/devtools");
  const cliReadme =
    cli && fs.existsSync(path.join(cli.directory, "README.md")) ? `${cli.relative}/README.md` : "";
  const selected = workspaces.filter(
    (pkg) => !options.package || pkg.manifest.name === options.package,
  );
  if (options.package && !selected.length)
    throw new Error(`Unknown workspace package: ${options.package}`);
  const packages = selected.filter((pkg) => !isPlaceholder(pkg));
  const outputs = catalogOutputs(root);
  const plans = packages.map((pkg) => {
    validateManifest(pkg.manifest, catalogs);
    const output = outputs.get(pkg.manifest.name);
    return { ...renderCatalog(root, pkg, cliReadme, options.renderRegistry, output), pkg };
  });
  const result: CatalogResult = {
    changed: [],
    packages: packages.map((pkg) => pkg.manifest.name),
    stale: [],
  };
  for (const plan of plans) {
    if (same(plan.catalogPath, plan.rendered)) continue;
    result.stale.push(plan.pkg.relative);
    if (options.check) continue;
    fs.writeFileSync(plan.catalogPath, plan.rendered);
    result.changed.push(plan.pkg.relative);
  }
  return result;
}
