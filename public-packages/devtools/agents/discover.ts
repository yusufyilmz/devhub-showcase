import { lstatSync, readFileSync, realpathSync } from "node:fs";
import { basename, join, relative, sep } from "node:path";

import { code } from "../catalog/table.ts";
import { markdown, object, slug, text } from "../lookup/markdown.ts";
import { discoverMarkdown } from "../lookup/repository.ts";
import { workspacePackageDirs } from "../shared/repository.ts";

export function read(root: string, file: string) {
  const path = join(root, file);
  const entry = lstatSync(path, { throwIfNoEntry: false });
  if (!entry) return;
  if (!entry.isFile() || realpathSync(path) !== path)
    throw new Error(`Expected a regular file inside the repository: ${file}`);
  return readFileSync(path, "utf8");
}

function manifest(root: string, path: string) {
  const raw = read(root, path);
  if (!raw) throw new Error(`Missing ${path}`);
  const data: unknown = JSON.parse(raw);
  if (!object(data)) throw new Error(`Invalid ${path}`);
  return data;
}

function plain(value: unknown) {
  return typeof value === "string"
    ? value
        .replace(/\s+/g, " ")
        .trim()
        .replace(/[\\`*[\]<>|]/g, "\\$&")
    : "";
}

function link(name: string, file: string, asCode = false) {
  const path = file
    .split("/")
    .map((segment) => encodeURIComponent(segment).replaceAll("(", "%28").replaceAll(")", "%29"))
    .join("/");
  return `[${asCode ? code(name) : plain(name)}](${path})`;
}

function summary(value: unknown) {
  const line = plain(value);
  const first = line.split(/(?<=[.!?])\s/, 1)[0] ?? "";
  return first.length > 180 ? `${first.slice(0, 177).replace(/\s+\S*$/, "")}…` : first;
}

function documentInfo(root: string, file: string) {
  const { metadata, nodes } = markdown(
    `${(read(root, file) ?? "").replaceAll("\r\n", "\n").slice(0, 10000)}\n`,
  );
  const heading = nodes.find((node) => node.type === "heading" && node.depth === 1);
  const title = typeof metadata.title === "string" ? metadata.title : text(heading);
  return { metadata, nodes, title };
}

function describe(root: string, file: string, isDoc: boolean) {
  const { metadata, nodes, title } = documentInfo(root, file);
  const fallback =
    basename(file) === "SKILL.md" ? file.split("/").at(-2) : basename(file).replace(/\.mdx?$/i, "");
  const name = typeof metadata.name === "string" ? metadata.name : title || fallback || file;
  const when = nodes.findIndex(
    (node) => node.type === "heading" && /^when to (read|use)\b/i.test(text(node)),
  );
  const paragraph =
    when < 0
      ? nodes.find(
          (node) =>
            node.type === "blockquote" ||
            (node.type === "paragraph" && !/^Task\s+\S+$/i.test(text(node))),
        )
      : nodes[when + 1];
  const intro =
    paragraph?.type === "paragraph" || paragraph?.type === "blockquote"
      ? summary(text(paragraph))
      : "";
  const description = summary(metadata.description) || (isDoc && !intro.endsWith("…") ? intro : "");
  return { description, file, hasWhen: when >= 0, name };
}

function topic({ name, description, file }: ReturnType<typeof describe>) {
  return `- ${link(name, file)}${description ? ` — ${description}` : ""}`;
}

function workspaceTopic(root: string, folder: string) {
  const guide = describe(root, `${folder}/README.md`, true);
  if (!guide.hasWhen) return "";

  const directory = `${folder}/docs`;
  const files = discoverMarkdown(root, directory, { recursive: false });
  if (!files.length) return topic(guide);
  const index = files.find((file) => /\/README\.mdx?$/i.test(file));
  const articles = (index ? [index] : files).map(
    (file) => `  - ${link(describe(root, file, true).name, file)}`,
  );
  return [`${topic(guide)} ${link("Browse docs", directory)}`, ...articles].join("\n");
}

function docs(root: string) {
  const files = discoverMarkdown(root, "docs");
  const hubs = new Set(
    files
      .filter((file) => /\/README\.mdx?$/i.test(file))
      .map((file) => file.slice(0, file.lastIndexOf("/"))),
  );
  // Use a nested guide's index in place of a long list of individual articles.
  return files
    .filter((file) => {
      const parts = file.split("/");
      for (let i = 2; i < parts.length; i++) {
        if (
          hubs.has(parts.slice(0, i).join("/")) &&
          (i < parts.length - 1 || !/^README\.mdx?$/i.test(parts[i]!))
        )
          return false;
      }
      return true;
    })
    .map((file) => topic(describe(root, file, true)))
    .join("\n");
}

function decisions(root: string, files: string[], kind: string, routes?: unknown) {
  const available = new Map<string, { name: string; description: string; file: string }>();
  for (const file of files) {
    const id = basename(file) === "SKILL.md" ? file.split("/").at(-2)! : basename(file, ".md");
    if (available.has(id)) throw new Error(`Duplicate ${kind} id: ${id}`);
    available.set(id, describe(root, file, false));
  }
  const lines: string[] = [];
  const used = new Set<string>();
  if (routes !== undefined) {
    if (!object(routes)) throw new Error("skillRoutes must map tasks to lists of skill folders");
    for (const [task, ids] of Object.entries(routes)) {
      if (!task.trim() || !Array.isArray(ids) || !ids.length)
        throw new Error(`Invalid skill route: ${task}`);
      const links = ids.map((id: unknown) => {
        const entry = typeof id === "string" ? available.get(id) : undefined;
        if (!entry || typeof id !== "string") throw new Error(`Unknown skill for ${task}: ${id}`);
        used.add(id);
        return link(entry.name, entry.file);
      });
      lines.push(`| ${plain(task)} | ${links.join(" → ")} |`);
    }
  }
  for (const [id, entry] of available) {
    if (!used.has(id))
      lines.push(`| ${entry.description || plain(entry.name)} | ${link(entry.name, entry.file)} |`);
  }
  return lines.length
    ? [`| When you need to… | ${kind} |`, "| --- | --- |", ...lines].join("\n")
    : "";
}

function repositoryConventions(root: string) {
  const path = "docs/conventions.md";
  if (!lstatSync(join(root, path), { throwIfNoEntry: false })?.isFile())
    return { conventionsLink: "", pullRequestLink: "" };
  const { nodes } = markdown(read(root, path)!);
  const target = nodes.find(
    (node) => node.type === "heading" && /pull requests?|commits?/i.test(text(node)),
  );
  return {
    conventionsLink: `Read [engineering conventions](${path}) before changing code or package boundaries.`,
    pullRequestLink: target
      ? `Follow the [commit and pull request conventions](${path}#${slug(text(target))}).`
      : "",
  };
}

function manager(root: string, pkg: Record<string, unknown>) {
  const pin = typeof pkg.packageManager === "string" ? pkg.packageManager.split("+")[0] : "";
  const has = (file: string) => lstatSync(join(root, file), { throwIfNoEntry: false })?.isFile();
  const fallback =
    has("pnpm-lock.yaml") || has("pnpm-workspace.yaml")
      ? "pnpm"
      : has("yarn.lock")
        ? "yarn"
        : has("bun.lock") || has("bun.lockb")
          ? "bun"
          : "npm";
  const name = pin?.split("@")[0] || fallback;
  if (!["npm", "pnpm", "yarn", "bun"].includes(name))
    throw new Error(`Unsupported package manager: ${name}`);
  const install =
    name === "npm" && (has("package-lock.json") || has("npm-shrinkwrap.json"))
      ? "npm ci"
      : `${name} install`;
  const lock =
    (name === "pnpm" && has("pnpm-lock.yaml")) || (name === "bun" && has("bun.lock"))
      ? " --frozen-lockfile"
      : "";
  return { install: install + lock, pin: pin || name, run: name === "npm" ? "npm run" : name };
}

const tools: Record<string, string> = {
  "@biomejs/biome": "Biome",
  "@playwright/test": "Playwright",
  eslint: "ESLint",
  jest: "Jest",
  next: "Next.js",
  prettier: "Prettier",
  react: "React",
  storybook: "Storybook",
  svelte: "Svelte",
  tailwindcss: "Tailwind CSS",
  turbo: "Turborepo",
  typescript: "TypeScript",
  vite: "Vite",
  vitest: "Vitest",
  vue: "Vue",
};

function toolchain(root: string, packages: Record<string, unknown>[], pin: string) {
  const engines = packages[0]?.engines;
  const node =
    read(root, ".nvmrc")?.trim() ||
    read(root, ".node-version")?.trim() ||
    (object(engines) ? engines.node : undefined);
  const deps = new Set(
    packages.flatMap((pkg) =>
      ["dependencies", "devDependencies", "peerDependencies"].flatMap((key) =>
        object(pkg[key]) ? Object.keys(pkg[key]) : [],
      ),
    ),
  );
  const names = Object.entries(tools)
    .filter(([dep]) => deps.has(dep))
    .map(([, name]) => name);
  if (!deps.has("typescript")) names.unshift("JavaScript");
  return [
    `- Use Node.js${typeof node === "string" ? ` ${code(node)}` : ""} and ${code(pin)}.`,
    `- ${names.join(", ")}.`,
  ].join("\n");
}

function workspaceEntry(root: string, folder: string, name?: string) {
  const parts = folder.split("/");
  const label = `${parts.at(-1)}/`;
  const refs = [name ? link(label, `${folder}/package.json`, true) : code(label)];
  if (name && name !== parts.at(-1)) refs.push(`— ${code(name)}`);
  const instructions = `${folder}/AGENTS.md`;
  if (lstatSync(join(root, instructions), { throwIfNoEntry: false })?.isFile())
    refs.push(`(${link("instructions", instructions)})`);
  const readme = `${folder}/README.md`;
  if (lstatSync(join(root, readme), { throwIfNoEntry: false })?.isFile())
    refs.push(`(${link("guide", readme)})`);
  return `${"  ".repeat(parts.length - 1)}- ${refs.join(" ")}`;
}

function workspaces(root: string) {
  const packages: Record<string, unknown>[] = [];
  const guides: string[] = [];
  const folders = new Map<string, string | undefined>();
  for (const dir of workspacePackageDirs(root)) {
    const path = relative(root, dir).split(sep).join("/");
    if (!path) continue;
    const data = manifest(root, `${path}/package.json`);
    packages.push(data);
    const guide = workspaceTopic(root, path);
    if (guide) guides.push(guide);
    const parts = path.split("/");
    for (let depth = 1; depth < parts.length; depth++) {
      const parent = parts.slice(0, depth).join("/");
      if (!folders.has(parent)) folders.set(parent, undefined);
    }
    folders.set(path, typeof data.name === "string" ? data.name : path);
  }
  // Sorting by segment keeps children beside their parent even for paths like ui and ui-kit.
  const paths = [...folders.keys()].sort((a, b) => {
    const left = a.split("/");
    const right = b.split("/");
    for (let i = 0; i < Math.min(left.length, right.length); i++) {
      if (left[i] !== right[i]) return left[i]! < right[i]! ? -1 : 1;
    }
    return left.length - right.length;
  });
  return {
    guides: guides.length ? `### Workspace guides\n\n${guides.join("\n")}` : "",
    packages,
    tree: paths.map((path) => workspaceEntry(root, path, folders.get(path))).join("\n"),
  };
}

function showsWorkspaceGuides(root: string) {
  const value: unknown =
    JSON.parse(read(root, "repo-cli.json") ?? "{}").agents?.workspaceGuides ?? true;
  if (typeof value !== "boolean") throw new Error("agents.workspaceGuides must be true or false");
  return value;
}

export function discover(root: string, routes?: unknown) {
  const pkg = manifest(root, "package.json");
  const { packages, tree, guides } = workspaces(root);
  const { pin, install, run } = manager(root, pkg);
  const readme = documentInfo(root, "README.md");
  const intro = readme.nodes.find((node) => node.type === "paragraph");
  const name = typeof pkg.name === "string" ? pkg.name : readme.title || "Project";
  const overview = summary(pkg.description) || summary(text(intro));
  return {
    run,
    scripts: object(pkg.scripts) ? pkg.scripts : {},
    sections: {
      ...repositoryConventions(root),
      agents: decisions(root, discoverMarkdown(root, ".agents/agents"), "Agent"),
      docs: [docs(root), showsWorkspaceGuides(root) && guides].filter(Boolean).join("\n\n"),
      install: `Install dependencies with ${code(install)}.`,
      overview: `${link(name, "package.json")}${overview ? ` — ${overview}` : ""}`,
      skills: decisions(
        root,
        discoverMarkdown(root, ".agents/skills").filter((file) => file.endsWith("/SKILL.md")),
        "Skill",
        routes,
      ),
      toolchain: toolchain(root, [pkg, ...packages], pin),
      workspaces: tree,
    },
  };
}
