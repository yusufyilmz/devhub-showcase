import fs from "node:fs";
import path from "node:path";
import process from "node:process";

const logInfo = console.log.bind(console);
const logWarn = console.warn.bind(console);

const SKIP_DIR = new Set<string>([
  ".claude",
  "node_modules",
  ".git",
  ".turbo",
  "dist",
  "coverage",
  ".next",
  "storybook-static",
  ".agents",
]);

const TEST_FILE = /\.(test|spec)\.(ts|tsx|mts|cts|js|jsx|mjs|cjs)$/;

type ParsedSpecifier =
  | { kind: "string"; path: string; innerStart: number; innerEnd: number }
  | { kind: "not-quoted"; at: number }
  | { kind: "unterminated" };

interface TransformResult {
  next: string;
  replacements: number;
  warnings: string[];
}

export interface ViMockToImportOptions {
  root?: string;
  skip?: string[];
  write?: boolean;
}

export interface ViMockToImportStats {
  filesChanged: number;
  filesScanned: number;
  totalReplacements: number;
}

/**
 * Unescapes characters inside single- or double-quoted JS string contents.
 */
function unescapeJsStringContents(raw: string, quote: string): string {
  let out = "";
  for (let i = 0; i < raw.length; i++) {
    const c = raw[i];
    if (c !== "\\") {
      out += c;
      continue;
    }
    const n = raw[i + 1];
    if (n === undefined) {
      out += "\\";
      break;
    }
    if (n === "\\" || n === quote) {
      out += n;
      i++;
      continue;
    }
    if (n === "n") {
      out += "\n";
      i++;
      continue;
    }
    if (n === "r") {
      out += "\r";
      i++;
      continue;
    }
    if (n === "t") {
      out += "\t";
      i++;
      continue;
    }
    if (n === "u" && /^[0-9a-fA-F]{4}/.test(raw.slice(i + 2, i + 6))) {
      out += String.fromCodePoint(Number.parseInt(raw.slice(i + 2, i + 6), 16));
      i += 5;
      continue;
    }
    out += n;
    i++;
  }
  return out;
}

/**
 * Finds index one past the closing paren of this `vi.mock(...)` call.
 */
function endOfViMockCall(content: string, viMockStartIdx: number): number {
  let p = viMockStartIdx + 7;
  const n = content.length;
  while (p < n && /\s/.test(content[p]!)) p++;
  if (content[p] !== "(") return viMockStartIdx + 7;

  let depth = 0;
  for (; p < n; p++) {
    const c = content[p];
    if (c === "(") depth++;
    else if (c === ")") {
      depth--;
      if (depth === 0) return p + 1;
    }
  }
  return n;
}

/**
 * Reads a quoted module specifier as the first argument of `vi.mock(...)`.
 */
function readQuotedSpecifier(content: string, openParen: number): ParsedSpecifier {
  let p = openParen + 1;
  const n = content.length;
  while (p < n && /\s/.test(content[p]!)) p++;

  const q = content[p];
  if (q !== '"' && q !== "'") {
    return { at: p, kind: "not-quoted" };
  }

  const innerStart = p;
  p++;
  let raw = "";
  while (p < n) {
    const c = content[p]!;
    if (c === "\\") {
      raw += c;
      p++;
      if (p < n) {
        raw += content[p]!;
        p++;
      }
      continue;
    }
    if (c === q) {
      p++;
      return {
        innerEnd: p,
        innerStart,
        kind: "string",
        path: unescapeJsStringContents(raw, q),
      };
    }
    raw += c;
    p++;
  }
  return { kind: "unterminated" };
}

/**
 * Recursively scans directories or single files for test files matching `TEST_FILE`.
 */
function walk(targetPath: string, onFile: (abs: string) => void): void {
  const stat = fs.statSync(targetPath);
  if (stat.isFile()) {
    if (TEST_FILE.test(targetPath)) {
      onFile(targetPath);
    }
    return;
  }

  const entries = fs.readdirSync(targetPath, { withFileTypes: true });
  for (const ent of entries) {
    const abs = path.join(targetPath, ent.name);
    if (ent.isDirectory()) {
      if (SKIP_DIR.has(ent.name)) continue;
      walk(abs, onFile);
    } else if (ent.isFile() && TEST_FILE.test(ent.name)) {
      onFile(abs);
    }
  }
}

/**
 * Transforms `vi.mock("specifier", ...)` to `vi.mock(import("specifier"), ...)`.
 */
function transformFile(content: string, skipSubstrings: readonly string[] = []): TransformResult {
  const warnings: string[] = [];
  let out = "";
  let i = 0;
  let replacements = 0;

  while (i < content.length) {
    const idx = content.indexOf("vi.mock", i);
    if (idx === -1) {
      out += content.slice(i);
      break;
    }

    const boundary = content[idx + 7];
    if (boundary && /[a-zA-Z0-9_$]/.test(boundary)) {
      out += content.slice(i, idx + 7);
      i = idx + 7;
      continue;
    }

    let p = idx + 7;
    while (p < content.length && /\s/.test(content[p]!)) p++;
    if (content[p] !== "(") {
      out += content.slice(i, p);
      i = p;
      continue;
    }
    const openParen = p;

    let pArg = openParen + 1;
    const n = content.length;
    while (pArg < n && /\s/.test(content[pArg]!)) pArg++;
    if (content.startsWith("import(", pArg)) {
      const end = endOfViMockCall(content, idx);
      out += content.slice(i, end);
      i = end;
      continue;
    }

    const parsed = readQuotedSpecifier(content, openParen);

    if (parsed.kind !== "string") {
      const end = endOfViMockCall(content, idx);
      if (parsed.kind === "not-quoted") {
        const at = parsed.at;
        warnings.push(
          at < n && content[at] === "`"
            ? "template-literal mock path"
            : "non-string first argument to vi.mock",
        );
      } else {
        warnings.push("unterminated string in vi.mock");
      }
      out += content.slice(i, end);
      i = end;
      continue;
    }

    const { path: modulePath, innerStart, innerEnd } = parsed;

    const skip = skipSubstrings.some((s) => s && modulePath.includes(s));
    if (skip) {
      out += content.slice(i, innerEnd);
      i = innerEnd;
      continue;
    }

    out += content.slice(i, innerStart);
    out += `import(${JSON.stringify(modulePath)})`;
    replacements += 1;
    i = innerEnd;
  }

  return { next: out, replacements, warnings };
}

// ─── Execution Logic ─────────────────────────────────────────────────────────

export function runViMockToImport(
  roots: string[] = [],
  options: ViMockToImportOptions = {},
): ViMockToImportStats {
  const write = Boolean(options.write);
  const skipList = (options.skip ?? [])
    .flatMap((s) => s.split(","))
    .map((s) => s.trim())
    .filter(Boolean);

  const rootDir = options.root ?? process.cwd();

  logInfo("Resolved ROOT:", rootDir);

  const monorepoDefaults = ["packages", "apps"]
    .map((d) => path.join(rootDir, d))
    .filter((d) => fs.existsSync(d));

  const startDirs =
    roots.length > 0
      ? roots.map((r) => path.resolve(rootDir, r))
      : monorepoDefaults.length > 0
        ? monorepoDefaults
        : [rootDir];

  let filesScanned = 0;
  let filesChanged = 0;
  let totalReplacements = 0;

  for (const dir of startDirs) {
    if (!fs.existsSync(dir)) {
      logWarn(`Skip missing path: ${dir}`);
      continue;
    }

    walk(dir, (abs) => {
      filesScanned++;
      const raw = fs.readFileSync(abs, "utf8");
      if (!raw.includes("vi.mock")) return;

      const { next, replacements, warnings } = transformFile(raw, skipList);
      const rel = path.relative(rootDir, abs);

      if (warnings.length > 0) {
        for (const w of warnings) logWarn(`${rel}: ${w}`);
      }

      if (replacements === 0) return;

      totalReplacements += replacements;
      filesChanged++;

      if (write) {
        fs.writeFileSync(abs, next, "utf8");
        logInfo(`Updated ${rel} (${replacements} replacement${replacements === 1 ? "" : "s"})`);
      } else {
        logInfo(
          `[dry-run] Would update ${rel} (${replacements} replacement${replacements === 1 ? "" : "s"})`,
        );
      }
    });
  }

  logInfo(
    `\n${filesChanged} file(s) ${write ? "updated" : "would be updated"}, ${totalReplacements} total replacement(s), ${filesScanned} file(s) scanned.`,
  );

  if (!write && filesChanged > 0) {
    logInfo("Re-run with --write to apply changes.");
  }

  return { filesChanged, filesScanned, totalReplacements };
}
