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
import { catalogQuery, catalogTitle, migrateCatalog, packageGuidance } from "./guidance.ts";
import { catalogOutputs, rebaseLinks } from "./outputs.ts";
import { missingReferences } from "./references.ts";
import { code } from "./table.ts";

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

const header = (guide: string) => `<!-- Generated catalog. Edit ${guide} and regenerate. -->\n\n`;
const packageTemplatePath = fileURLToPath(new URL("./templates/template.hbs", import.meta.url));
function sharedCatalogSource(
  pkg: WorkspacePackage,
  existing: string | undefined,
  cliReadme: string,
): string {
  const depth = pkg.relative === "." ? 0 : pkg.relative.split(/[\\/]/).filter(Boolean).length;
  const rootPrefix = "../".repeat(depth);
  const frontmatter = existing?.match(/^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/);
  const metadata: unknown = frontmatter ? parse(frontmatter[1]!) : {};
  if (
    !object(metadata) ||
    ("query" in metadata &&
      (typeof metadata.query !== "string" || !/^[\w@./ -]+$/.test(metadata.query)))
  )
    throw new Error(`Invalid catalog guide metadata for ${pkg.relative}`);
  const body = existing?.slice(frontmatter?.[0].length ?? 0).trimStart();
  const guidance = packageGuidance(body);
  const { exports, main, module, types } = pkg.manifest;
  return renderHbs(fs.readFileSync(packageTemplatePath, "utf8"), {
    cliReadme: cliReadme ? `${rootPrefix}${cliReadme}#token-bounded-repository-lookup` : "",
    guidance,
    lookupCommand: cliReadme ? "pnpm --silent lookup" : "npx --no-install devtools lookup",
    name: pkg.manifest.name,
    publicApi: exports || main || module || types ? "yes" : "",
    query:
      typeof metadata.query === "string" ? metadata.query : catalogQuery(pkg.manifest.name, body),
    title: catalogTitle(pkg.manifest.name, body),
  }).replace(/\r\n/g, "\n");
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
function catalogSource(root: string, pkg: WorkspacePackage, cliReadme: string, output?: string) {
  const guidePath = path.join(pkg.directory, "catalog.guide.md");
  const localPath = path.join(pkg.directory, "CATALOG.md");
  const catalogPath = output ? path.join(root, output) : localPath;
  safePath(root, guidePath);
  safePath(root, catalogPath);
  const guide = fs.existsSync(guidePath) ? fs.readFileSync(guidePath, "utf8") : undefined;
  const migrate =
    guide === undefined && !output && fs.existsSync(localPath)
      ? migrateCatalog(pkg.manifest.name, fs.readFileSync(localPath, "utf8"))
      : undefined;
  return {
    catalogPath,
    guidePath,
    migrate,
    source: sharedCatalogSource(pkg, guide ?? migrate, cliReadme),
  };
}
function renderTemplate(
  source: string,
  pkg: WorkspacePackage,
  renderRegistry?: RegistryRenderer,
  output?: string,
): string {
  let rendered = source.replace(/<!-- catalog:([\w-]+) -->/g, (_marker, name: string) => {
    if (name === "commands" && pkg.manifest.name === "@mystudio/devtools")
      return renderCommandCatalog();
    if (name !== "package") throw new Error(`Unknown catalog marker ${name} in ${pkg.relative}`);
    return code(pkg.manifest.name);
  });
  if (rendered.includes("<!-- registry:")) {
    if (!renderRegistry) throw new Error(`No registry renderer configured for ${pkg.relative}`);
    const registryPath = path.join(pkg.directory, "registry.json");
    safePath(pkg.directory, registryPath);
    const registry = fs.existsSync(registryPath)
      ? JSON.parse(fs.readFileSync(registryPath, "utf8"))
      : undefined;
    rendered = renderRegistry(rendered, registry, pkg.manifest.name);
  }
  if (/<!--\s*(?:catalog|registry):/.test(rendered))
    throw new Error(`Malformed or unresolved catalog marker in ${pkg.relative}`);
  if (!output) return `${header("catalog.guide.md")}${rendered.trimEnd()}\n`;
  const moved = rebaseLinks(rendered, pkg.relative, path.posix.dirname(output));
  return `${header(path.posix.join(pkg.relative, "catalog.guide.md"))}${moved.trimEnd()}\n`;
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
    const template = catalogSource(root, pkg, cliReadme, output);
    const missing = missingReferences(template.source, pkg);
    if (missing.length)
      throw new Error(
        `${pkg.relative}/catalog.guide.md names missing exports or files: ${missing.join(", ")}`,
      );
    return {
      ...template,
      pkg,
      rendered: renderTemplate(template.source, pkg, options.renderRegistry, output),
    };
  });
  const result: CatalogResult = {
    changed: [],
    packages: packages.map((pkg) => pkg.manifest.name),
    stale: [],
  };
  for (const plan of plans) {
    if (!plan.migrate && same(plan.catalogPath, plan.rendered)) continue;
    result.stale.push(plan.pkg.relative);
    if (options.check) continue;
    if (plan.migrate) fs.writeFileSync(plan.guidePath, plan.migrate, { flag: "wx" });
    if (!same(plan.catalogPath, plan.rendered)) fs.writeFileSync(plan.catalogPath, plan.rendered);
    result.changed.push(plan.pkg.relative);
  }
  return result;
}
