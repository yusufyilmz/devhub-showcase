import { execFileSync } from "node:child_process";
import { globSync, readFileSync, writeFileSync } from "node:fs";
import { join, resolve } from "node:path";

const root = resolve(import.meta.dirname, "..");
const dist = join(root, "dist");
const src = join(root, "src");

// tsdown writes the JavaScript, declarations, and CSS and declaration assets from tsdown.config.ts.
// Its log goes to stderr: `pnpm pack --json` runs this build, and stdout must stay JSON.
execFileSync("tsdown", [], { cwd: root, stdio: ["inherit", 2, "inherit"] });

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

// Entries are filtered by the config; this guards against dev-only modules imported by production code.
const unexpectedFiles = globSync(excluded, { cwd: dist });
if (unexpectedFiles.length > 0) {
  throw new Error(
    `Development-only files included in production build:\n${unexpectedFiles.join("\n")}`,
  );
}

// tsdown drops side-effect CSS imports and leaves a marker in their place, in source order.
// Restore each import so consumers still load the stylesheets the source asked for.
const markers = /\/\* empty css[^*]*\*\//g;
for (const file of globSync(["**/*.ts", "**/*.tsx"], { cwd: src, exclude: excluded })) {
  const cssImports = [
    ...readFileSync(join(src, file), "utf8").matchAll(
      /^import\s+["'](\.{1,2}\/[^"']+\.css)["'];?/gm,
    ),
  ].map((match) => match[1]);
  if (cssImports.length === 0) continue;
  const output = join(dist, file.replace(/\.tsx?$/, ".js"));
  const content = readFileSync(output, "utf8");
  const markerCount = content.match(markers)?.length ?? 0;
  if (markerCount !== cssImports.length) {
    throw new Error(`Expected ${cssImports.length} CSS markers in ${file}, found ${markerCount}`);
  }
  let index = 0;
  writeFileSync(
    output,
    content.replace(markers, () => `import ${JSON.stringify(cssImports[index++])};`),
  );
}
