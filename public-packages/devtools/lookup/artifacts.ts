import fs from "node:fs";
import path from "node:path";

import { registerRows } from "../design/figma/register-rows.ts";
import { withoutCatalogLookup } from "../generators/catalog/guidance.ts";
import { skillCatalogs } from "../generators/catalog/installed.ts";
import { catalogOutputs } from "../generators/catalog/outputs.ts";
import { repositoryRoot } from "../shared/repository/repository.ts";
import { SKILL_DISCOVERY_TARGETS } from "./artifact-paths.ts";
import { importPath, parseCatalog, validPackageName } from "./catalog.ts";
import { catalogAudience } from "./catalog-sections.ts";
import { digest, type MarkdownNode, markdown, object, slug, text, versions } from "./markdown.ts";
import {
  discoverJson,
  discoverMarkdown,
  repositorySymbols,
  workspaceDirectories,
} from "./repository.ts";
import { LookupError, type LookupRecord } from "./types.ts";

/** Reads only the selected project's artifacts, never the tools bundle or module root. */
export class ArtifactReader {
  readonly root: string;
  readonly inputs = new Map<string, string>();
  private symbolRecords?: LookupRecord[];
  private catalogRows?: LookupRecord[];
  private readonly fingerprints = new Map<string, string>();
  unresolved = 0;
  constructor(root?: string) {
    this.root = fs.realpathSync(root ?? repositoryRoot());
  }
  private inside(candidate: string) {
    const relative = path.relative(this.root, candidate);
    return relative !== ".." && !relative.startsWith(`..${path.sep}`) && !path.isAbsolute(relative);
  }
  read(file: string): string;
  read(file: string, optional: boolean): string | undefined;
  read(file: string, optional = false): string | undefined {
    const cached = this.inputs.get(file);
    if (cached !== undefined) return cached;
    const candidate = path.resolve(this.root, file);
    if (!this.inside(candidate))
      throw new LookupError("unsafe_path", "Artifact must remain within the selected project");
    try {
      const resolved = fs.realpathSync(candidate);
      if (!this.inside(resolved) || !fs.statSync(resolved).isFile()) {
        throw new LookupError("unsafe_path", `Unsafe artifact: ${file}`);
      }
      const content = fs.readFileSync(resolved, "utf8").replace(/\r\n/g, "\n");
      this.inputs.set(file, content);
      return content;
    } catch (error) {
      if (["ENOENT", "ENOTDIR"].includes((error as NodeJS.ErrnoException).code ?? "")) {
        if (optional) return undefined;
        throw new LookupError(
          "missing_artifact",
          `Missing ${file} in the selected project; do not generate/install automatically`,
        );
      }
      throw error;
    }
  }
  identity(): string {
    return digest(
      JSON.stringify([this.root, [...this.inputs].sort(([a], [b]) => a.localeCompare(b))]),
    );
  }
  private recordId(kind: string, file: string, content: string, key: string) {
    const fingerprint = this.fingerprints.get(file) ?? digest(content);
    this.fingerprints.set(file, fingerprint);
    return `${kind}:${digest(JSON.stringify([file, fingerprint, key])).slice(0, 24)}`;
  }
  symbols(): LookupRecord[] {
    if (this.symbolRecords) return this.symbolRecords;
    const file = ".ai/manifest.json";
    const content = this.read(file, true);
    if (content === undefined) {
      this.symbolRecords = repositorySymbols(this);
      return this.symbolRecords;
    }
    const raw: unknown = JSON.parse(content);
    const { original, unresolved, packages } = manifestInventory(raw);
    this.unresolved += unresolved;
    // Reuse the imports reader's compatible normalization and deduplication.
    const parsed = original.size ? parseCatalog(raw) : [];
    const packageVersions = new Map<string, Record<string, string>>();
    for (const pkg of packages) {
      const catalog = this.read(`.ai/catalogs/${pkg.split("/").at(-1)}-catalog.md`, true);
      packageVersions.set(pkg, catalog ? versions(markdown(catalog).metadata, pkg) : {});
    }
    this.symbolRecords = parsed.flatMap((entry) => {
      const source = original.get(
        JSON.stringify([entry.package, entry.subpath, entry.name, entry.kind]),
      );
      if (!source) return [];
      const module = importPath(entry);
      return [
        {
          artifact: file,
          audience: source.audience,
          export: source.export,
          id: this.recordId("symbol", file, content, `${module}:${source.export}`),
          import: module,
          kind: entry.kind,
          package: entry.package,
          subpath: entry.subpath ? `./${entry.subpath}` : ".",
          versions: packageVersions.get(entry.package) ?? {},
        },
      ];
    });
    return this.symbolRecords;
  }
  capabilities(): LookupRecord[] {
    const bundled = path.join(this.root, ".ai/manifest.json");
    if (!fs.existsSync(bundled)) return this.documents("catalog");
    const inventory = this.symbols();
    return discoverMarkdown(this.root, ".ai/catalogs").flatMap((file) =>
      this.capabilityFile(file, inventory),
    );
  }
  private capabilityFile(file: string, inventory: LookupRecord[]): LookupRecord[] {
    const content = this.read(file);
    const { metadata, nodes } = markdown(content);
    const heading = nodes.find((node) => node.type === "heading" && node.depth === 1);
    const pkg = typeof metadata.name === "string" ? metadata.name : text(heading);
    if (!validPackageName(pkg))
      throw new LookupError("invalid_schema", `Catalog package heading missing: ${file}`);
    const table = nodes.find(
      (node) => node.type === "table" && text(node.children?.[0]?.children?.[0]) === "Capability",
    );
    if (!table)
      throw new LookupError("invalid_schema", `Compact capability table missing: ${file}`);
    return (table.children ?? []).slice(1).flatMap((row) => {
      const cells = (row.children ?? []).map(text);
      if (cells.length !== 3 || cells.some((cell) => !cell))
        throw new LookupError("invalid_schema", `Invalid capability row: ${file}`);
      const [name, purpose, module] = cells as [string, string, string];
      const owner = inventory.find((record) => record.package === pkg && record.import === module);
      if (!owner) return [];
      return [
        {
          artifact: file,
          audience: owner.audience,
          id: this.recordId("capability", file, content, `${name}:${module}`),
          import: module,
          name,
          package: pkg,
          purpose,
          subpath: owner.subpath,
          versions: versions(metadata, pkg),
        },
      ];
    });
  }
  design(): LookupRecord[] {
    const bundled = fs.existsSync(path.join(this.root, ".ai/manifest.json"));
    const file =
      bundled && fs.existsSync(path.join(this.root, ".ai/DESIGN.md"))
        ? ".ai/DESIGN.md"
        : "DESIGN.md";
    return this.sections(file, "design");
  }
  documents(kind: "docs" | "skills" | "catalog"): LookupRecord[] {
    if (kind === "catalog" && this.catalogRows) return this.catalogRows;
    if (kind === "docs") return this.documentation();
    const files =
      kind === "catalog"
        ? [
            "CATALOG.md",
            ...workspaceDirectories(this).map((dir) => path.posix.join(dir, "CATALOG.md")),
            ...catalogOutputs(this.root).values(),
            ...Object.values(skillCatalogs).map(({ output }) => output),
          ].filter((file) => this.read(file, true) !== undefined)
        : this.skillFiles();
    const rows = [...new Set(files)]
      .sort()
      .flatMap((file) =>
        kind === "catalog" ? this.catalogRecords(file) : this.sections(file, kind),
      );
    if (kind === "catalog") this.catalogRows = rows;
    return rows;
  }
  private *documentationRoots() {
    for (const dir of new Set([".", ...workspaceDirectories(this)])) {
      const manifest = this.read(path.posix.join(dir, "package.json"), true);
      const owner: string | undefined = manifest ? JSON.parse(manifest).name : undefined;
      yield { dir, owner };
    }
  }
  private documentation(): LookupRecord[] {
    // Keep ownership on nested guides so a package filter works for searches and full records.
    const files = new Map<string, string | undefined>();
    for (const { dir, owner } of this.documentationRoots()) {
      const names = dir === "." ? ["README.md", "AGENTS.md"] : ["README.md"];
      for (const name of names) {
        const file = path.posix.join(dir, name);
        if (this.read(file, true) !== undefined) files.set(file, owner);
      }
      for (const file of discoverMarkdown(this.root, path.posix.join(dir, "docs")))
        files.set(file, owner);
    }
    return [...files.keys()].sort().flatMap((file) => this.sections(file, "docs", files.get(file)));
  }
  private skillFiles() {
    const seen = new Set<string>();
    return SKILL_DISCOVERY_TARGETS.flatMap((dir) => {
      const absolute = path.join(this.root, dir);
      if (!fs.existsSync(absolute)) return [];
      const real = fs.realpathSync(absolute);
      if (seen.has(real)) return [];
      seen.add(real);
      return discoverMarkdown(this.root, dir).filter(
        (file) => path.posix.basename(file) !== "CATALOG.md",
      );
    });
  }
  /** Read dedicated inventory folders only, never arbitrary workspace JSON or CSV data. */
  ledgers(): LookupRecord[] {
    const records: LookupRecord[] = [];
    for (const { dir, owner } of this.documentationRoots()) {
      for (const folder of ["figma", "designs"]) {
        const files = discoverJson(this.root, path.posix.join(dir, "docs", folder));
        for (const file of files) {
          const rows = file.endsWith(".csv")
            ? familyRecords(file, this.read(file))
            : this.ledgerRecords(file);
          for (const row of rows) records.push(owner ? { ...row, package: owner } : row);
        }
      }
    }
    return records;
  }
  private ledgerRecords(file: string): LookupRecord[] {
    const content = this.read(file);
    const data: unknown = JSON.parse(content);
    const base = path.posix.basename(file, ".json");
    const fileDigest = digest(content);
    const records: LookupRecord[] = [];
    const seen = new Map<string, number>();
    const add = (location: string, value: unknown) => {
      const count = seen.get(location) ?? 0;
      seen.set(location, count + 1);
      records.push({
        artifact: file,
        content: JSON.stringify(value),
        heading: `${base}: ${location}`,
        id: `ledger:${digest(JSON.stringify([file, fileDigest, location, count])).slice(0, 24)}`,
        versions: {},
      });
    };
    const label = (row: unknown, index: number): string => {
      if (Array.isArray(row)) {
        const words = row.filter((entry) => typeof entry === "string").slice(0, 2);
        return words.length ? words.join(" ") : String(index);
      }
      if (object(row)) {
        for (const name of ["family", "id", "title", "name", "file", "path", "route"]) {
          if (typeof row[name] === "string") return row[name] as string;
        }
      }
      return String(index);
    };
    const expand = (location: string, value: unknown, depth: number) => {
      if (
        Array.isArray(value) &&
        value.length > 1 &&
        value.some((row) => typeof row === "object")
      ) {
        for (const [index, row] of value.entries()) add(`${location}[${label(row, index)}]`, row);
      } else if (object(value) && depth < 2 && Object.keys(value).length > 1) {
        for (const [name, child] of Object.entries(value))
          expand(`${location}.${name}`, child, depth + 1);
      } else add(location, value);
    };
    if (!object(data)) {
      add("document", data);
      return records;
    }
    const scalars: Record<string, unknown> = {};
    for (const [name, value] of Object.entries(data)) {
      if (value === null || typeof value !== "object") scalars[name] = value;
      else expand(name, value, 0);
    }
    if (Object.keys(scalars).length) add("summary", scalars);
    return records;
  }
  /** The package folder that a catalog describes. */
  private catalogOwner(file: string): string {
    const name = [...catalogOutputs(this.root)].find(([, output]) => output === file)?.[0];
    const owner =
      name &&
      workspaceDirectories(this).find((dir) => {
        const manifest = this.read(path.posix.join(dir, "package.json"), true);
        return manifest && JSON.parse(manifest).name === name;
      });
    const installed = Object.values(skillCatalogs).find(({ output }) => output === file);
    return owner || (installed ? `node_modules/${installed.package}` : path.posix.dirname(file));
  }
  private catalogRecords(file: string): LookupRecord[] {
    const content = this.read(file);
    const { body, nodes, metadata: frontmatter } = markdown(withoutCatalogLookup(content));
    const manifestFile = `${this.catalogOwner(file)}/package.json`;
    const manifest = this.read(manifestFile, true);
    const metadata = manifest ? JSON.parse(manifest) : frontmatter;
    let heading = file;
    const records: LookupRecord[] = [];
    const facts = catalogFacts(metadata);
    for (const node of nodes) {
      if (node.type === "heading") {
        heading = text(node);
        continue;
      }
      if (["html", "thematicBreak"].includes(node.type)) continue;
      const chunks = node.type === "table" ? (node.children ?? []).slice(1) : [node];
      for (const [index, chunk] of chunks.entries()) {
        records.push({
          artifact: file,
          ...catalogExcerpt(body, node, chunk, heading),
          id: this.recordId("catalog", file, content, `${node.position.start.offset}:${index}`),
          ...facts,
        });
      }
    }
    return records;
  }
  private sections(file: string, kind: string, owner?: string): LookupRecord[] {
    const content = this.read(file);
    const { metadata, body, nodes } = markdown(content);
    const headings = nodes.filter((n) => n.type === "heading" && (n.depth ?? 0) >= 2);
    const packageMetadata = owner
      ? undefined
      : this.read(path.posix.join(path.posix.dirname(file), "package.json"), true);
    const pkg = packageMetadata ? (JSON.parse(packageMetadata).name as string) : owner;
    if (!headings.length) {
      return [
        {
          artifact: file,
          content: body.trim(),
          heading: typeof metadata.name === "string" ? metadata.name : file,
          id: this.recordId(kind, file, content, "whole"),
          ...(pkg ? { package: pkg } : {}),
          versions: versions(metadata, pkg),
        },
      ];
    }
    const sections = headings.map((node, index) => ({
      content: body
        .slice(
          node.position.start.offset,
          headings[index + 1]?.position?.start.offset ?? body.length,
        )
        .trim(),
      depth: node.depth ?? 2,
      heading: text(node),
    }));
    const crossCutting = new Set([
      "Visual direction",
      "Interaction states",
      "Do and don't",
      "Consumer workflow",
      "Known gaps",
    ]);
    const constraints = sections.filter((s) => crossCutting.has(s.heading)).map((s) => s.content);
    const preamble = body.slice(0, headings[0]?.position.start.offset ?? 0).trim();
    const anchors = new Map<string, number>();
    const parents: typeof sections = [];
    return sections.map((section) => {
      while (parents.length && (parents.at(-1)?.depth ?? 0) >= section.depth) parents.pop();
      const prerequisites = parents.map((parent) => parent.content);
      parents.push(section);
      const base = slug(section.heading);
      const duplicate = anchors.get(base) ?? 0;
      anchors.set(base, duplicate + 1);
      return {
        anchor: duplicate ? `${base}-${duplicate}` : base,
        artifact: file,
        constraints: [
          ...new Set([
            preamble,
            ...constraints.filter((c) => c !== section.content),
            ...prerequisites,
          ]),
        ].filter(Boolean),
        ...(typeof metadata.description === "string" ? { purpose: metadata.description } : {}),
        content: section.content,
        heading: section.heading,
        id: this.recordId(kind, file, content, `${section.heading}:${duplicate}`),
        ...(pkg ? { package: pkg } : {}),
        versions: versions(metadata, pkg),
      };
    });
  }
}

type ManifestOwner = { export: string; audience: "UI" | "SERVER" | "SHARED" };
function validateEntry(
  pkg: string,
  subpath: string,
  entry: unknown,
): { exports: string[]; audience?: string } {
  if (
    (subpath !== "." && !subpath.startsWith("./")) ||
    subpath.split("/").includes("..") ||
    !object(entry)
  )
    throw new LookupError("invalid_schema", `Invalid manifest subpath: ${pkg} ${subpath}`);
  if (
    !Array.isArray(entry.exports) ||
    !entry.exports.every((name) => typeof name === "string" && name.trim())
  )
    throw new LookupError("invalid_schema", `Invalid manifest exports: ${pkg} ${subpath}`);
  if (entry.audience !== undefined && !["UI", "SERVER", "SHARED"].includes(String(entry.audience)))
    throw new LookupError("invalid_schema", `Invalid manifest audience: ${pkg} ${subpath}`);
  return entry as { exports: string[]; audience?: string };
}
function manifestInventory(raw: unknown) {
  if (!object(raw))
    throw new LookupError("invalid_schema", "Manifest must be package → subpath → exports");
  const original = new Map<string, ManifestOwner>();
  let unresolved = 0;
  for (const [pkg, subpaths] of Object.entries(raw)) {
    if (!validPackageName(pkg) || pkg.includes("..") || !object(subpaths))
      throw new LookupError("invalid_schema", `Invalid manifest package: ${pkg}`);
    for (const [subpath, rawEntry] of Object.entries(subpaths)) {
      const entry = validateEntry(pkg, subpath, rawEntry);
      unresolved += registerExports(pkg, subpath, entry, original);
    }
  }
  return { original, packages: Object.keys(raw), unresolved };
}
function familyRecords(artifact: string, content: string): LookupRecord[] {
  const rows = registerRows(content);
  const header = rows.next().value;
  if (!header?.length) return [];
  if (!header.includes("record") || !header.includes("figma_nodes")) {
    const version = digest(content);
    return Array.from(rows, (row, index) => ({
      artifact,
      content: JSON.stringify(Object.fromEntries(header.map((key, i) => [key, row[i]]))),
      heading: row[0] ?? String(index),
      id: `ledger:${digest(JSON.stringify([artifact, version, index])).slice(0, 24)}`,
      versions: {},
    }));
  }
  const keys = [
    "family",
    "figma_nodes",
    "v2_owner",
    "export",
    "source",
    "stories",
    "storybook_gap",
    "code_connect",
    "task",
  ];
  const columns = keys.map((key) => [key, header.indexOf(key)] as const);
  const kind = header.indexOf("record");
  const fileDigest = digest(content);
  const records: LookupRecord[] = [];
  for (const row of rows) {
    if (row[kind] !== "family") continue;
    const fields = Object.fromEntries(columns.map(([key, index]) => [key, row[index]]));
    const heading = `${fields.family} · ${fields.figma_nodes}`;
    records.push({
      artifact,
      content: JSON.stringify(fields),
      heading,
      id: `ledger:${digest(JSON.stringify([artifact, fileDigest, heading])).slice(0, 24)}`,
      versions: {},
    });
  }
  return records;
}

function unresolvedExport(subpath: string, exported: string): boolean {
  return subpath.includes("*") || exported.includes("*") || /^namespace\s/.test(exported);
}
function catalogFacts(
  metadata: Record<string, unknown>,
): Pick<LookupRecord, "package" | "audience" | "versions"> {
  if (typeof metadata.name !== "string") return { versions: {} };
  return {
    audience: catalogAudience(metadata.name, ".", {}, metadata),
    package: metadata.name,
    versions: versions(metadata, metadata.name),
  };
}
function catalogExcerpt(body: string, node: MarkdownNode, chunk: MarkdownNode, heading: string) {
  const excerpt = body.slice(chunk.position.start.offset, chunk.position.end.offset);
  if (node.type !== "table") return { content: excerpt, heading };
  const header = body.slice(node.position.start.offset, node.children?.[1]?.position.start.offset);
  return {
    content: `${header}${excerpt}`.trim(),
    heading: `${heading}: ${text(chunk.children?.[0] ?? chunk)}`,
  };
}

function registerExports(
  pkg: string,
  subpath: string,
  entry: { exports: string[]; audience?: string },
  original: Map<string, ManifestOwner>,
): number {
  const audience = catalogAudience(pkg, subpath, entry);
  let unresolved = 0;
  for (const exported of entry.exports) {
    if (unresolvedExport(subpath, exported)) {
      unresolved++;
      continue;
    }
    const key = JSON.stringify([
      pkg,
      subpath === "." ? "" : subpath.slice(2),
      exported.replace(/^type\s+/, "").trim(),
      /^type\s/.test(exported) ? "type" : "value",
    ]);
    original.set(key, { audience, export: exported });
  }
  return unresolved;
}
