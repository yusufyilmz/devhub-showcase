import { execFileSync } from "node:child_process";
import {
  copyFileSync,
  existsSync,
  globSync,
  mkdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { dirname, join, resolve } from "node:path";

import { parse } from "@babel/parser";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const src = join(root, "src");

// Keep the module tree and React directives. TypeScript's bundler resolution leaves
// relative specifiers without extensions, which native ESM consumers cannot load.
function withExtension(file, specifier) {
  const target = resolve(dirname(file), specifier);
  for (const suffix of [".js", "/index.js"]) {
    const path = target + suffix;
    if (existsSync(path) || existsSync(path.replace(/\.js$/, ".d.ts"))) {
      return specifier + suffix;
    }
  }
  throw new Error(`Missing relative module ${specifier} in ${file}`);
}

// Babel 8 uses `source` for static imports, re-exports, dynamic imports and
// nested TypeScript import types such as `import("./model").Value`.
function collectSpecifiers(node, refs) {
  if (!node?.type) return;
  if (node.source?.type === "StringLiteral") refs.push(node.source);
  for (const child of Object.values(node)) {
    if (Array.isArray(child)) {
      for (const item of child) collectSpecifiers(item, refs);
    } else if (child?.type) collectSpecifiers(child, refs);
  }
}

function rewriteImports(file) {
  const source = readFileSync(file, "utf8");
  const { program } = parse(source, {
    plugins: file.endsWith(".d.ts") ? [["typescript", { dts: true }]] : [],
    sourceType: "module",
  });
  const refs = [];
  collectSpecifiers(program, refs);
  let result = source;
  for (const ref of refs.sort((a, b) => b.start - a.start)) {
    if (!ref.value.startsWith(".") || /\.(?:css|js|json)$/.test(ref.value)) continue;
    const value = withExtension(file, ref.value);
    result = result.slice(0, ref.start) + JSON.stringify(value) + result.slice(ref.end);
  }
  if (result !== source) writeFileSync(file, result);
}

const excluded = [
  "**/assets/**",
  "**/story-helpers/**",
  "**/__mocks__/**",
  "**/__fixtures__/**",
  "**/__test-utils__/**",
  "**/__storybook__/**",
  "**/*.test.*",
  "**/*.spec.*",
  "**/*.stories.*",
  "**/*.examples.*",
  "**/*.fixtures.*",
  "**/*.figma.*",
  "**/*.mock.*",
  "**/*.mocks.*",
  "**/story-*.*",
  "**/testing.*",
];

rmSync(dist, { force: true, recursive: true });

execFileSync("tsc", ["-p", "tsconfig.build.json"], {
  cwd: root,
  stdio: "inherit",
});

for (const path of globSync(["**/*.css", "**/*.d.ts"], {
  cwd: src,
  exclude: excluded,
})) {
  mkdirSync(dirname(join(dist, path)), { recursive: true });
  copyFileSync(join(src, path), join(dist, path));
}

// TypeScript exclusions do not prevent imported files from being emitted.
const unexpectedFiles = globSync(excluded, {
  cwd: dist,
});

if (unexpectedFiles.length > 0) {
  throw new Error(
    `Development-only files included in production build:\n${unexpectedFiles.join("\n")}`,
  );
}

for (const path of globSync(["**/*.js", "**/*.d.ts"], {
  cwd: dist,
})) {
  rewriteImports(join(dist, path));
}
