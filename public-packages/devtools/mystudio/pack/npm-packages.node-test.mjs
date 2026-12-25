import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { createHash } from "node:crypto";
import { mkdtempSync, readdirSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { describe, it } from "node:test";

import { packCandidate } from "./candidate.mjs";
import { checkClientCommands } from "./client-commands.mjs";
import { retainCandidate } from "./release.mjs";

const root = resolve(import.meta.dirname, "../../../..");
const manifest = (dir) => JSON.parse(readFileSync(join(dir, "package.json"), "utf8"));
// Test helpers that workspaces import from source. They need devDependencies and stay off npm.
const workspaceOnlyExports = {
  devtools: ["./mocks/*", "./pglite-setup", "./playwright", "./vitest/*"],
};

function run(cwd, executable, ...args) {
  // pnpm's devtools launcher adds the checkout's dependencies to NODE_PATH.
  // The disposable app must resolve only the dependencies installed there.
  return execFileSync(executable, args, {
    cwd,
    encoding: "utf8",
    env: { ...process.env, NODE_PATH: undefined },
  });
}

function previewRelease(dir) {
  // Use only the temporary consumer's configuration. Never inherit registry credentials.
  const output = execFileSync(
    "npm",
    [
      "publish",
      "./package.tgz",
      "--dry-run",
      "--offline",
      "--ignore-scripts",
      "--registry=https://registry.invalid/",
      "--access=public",
      "--json",
      "--loglevel=error",
    ],
    {
      cwd: dir,
      encoding: "utf8",
      env: {
        HOME: dir,
        npm_config_globalconfig: join(dir, "global.npmrc"),
        npm_config_update_notifier: "false",
        PATH: process.env.PATH,
      },
    },
  );
  return JSON.parse(output);
}

function localDependencies(pkg) {
  return [pkg.dependencies, pkg.peerDependencies, pkg.optionalDependencies, pkg.devDependencies]
    .flatMap((deps) => Object.entries(deps ?? {}))
    .filter(
      ([name, version]) =>
        /^@(?:internal|shared|mystudio)\//.test(name) ||
        /^(?:catalog|workspace|file|link):|^npm:@(?:internal|shared|mystudio)\//.test(version),
    );
}

function checkArchive(t, dir, entries, pkg) {
  const files = new Set(entries);
  t.assert.equal(files.size, entries.length, "Duplicate archive paths");
  for (const file of files) {
    t.assert.match(file, /^package\//);
    t.assert.doesNotMatch(
      file,
      /\\|\/(?:\.\.?|node_modules)(?:\/|$)|\/\.(?:env|npmrc|git)|\.test\./,
    );
  }
  // Inspect only regular files in the exact tarball that the consumer will install.
  for (const line of run(dir, "tar", "-tvzf", "package.tgz").trim().split("\n")) {
    t.assert.match(line, /^-/);
  }
  run(dir, "tar", "-xzf", "package.tgz");
  for (const file of files) {
    if (!/\.(?:[cm]?js|tsx?|css)$/.test(file)) continue;
    const source = readFileSync(join(dir, file), "utf8");
    const workspaceImport = /\b(?:from|import|require)\s*\(?\s*["']@(?:internal|shared|mystudio)\//;
    t.assert.ok(!workspaceImport.test(source), `Workspace import in ${file}`);
  }
  for (const entry of [...Object.values(pkg.exports), ...Object.values(pkg.bin ?? {})]) {
    for (const target of typeof entry === "string" ? [entry] : Object.values(entry)) {
      t.assert.match(target, /^\.\//);
      const file = `package/${target.slice(2)}`;
      t.assert.ok(files.has(file), `Missing target ${target}`);
      if (target.endsWith(".js")) {
        t.assert.ok(
          files.has(file.replace(/\.js$/, ".d.ts")),
          `Missing declarations for ${target}`,
        );
      }
    }
  }
}

function install(dir, pkg, extra = {}) {
  const dependencies = {
    ...extra,
    [pkg.name]: "file:./package.tgz",
    "@types/node": pkg.devDependencies["@types/node"],
    typescript: pkg.devDependencies.typescript,
  };
  writeFileSync(
    join(dir, "package.json"),
    JSON.stringify({ dependencies, name: "package-consumer", private: true, type: "module" }),
  );
  // The disposable consumer adds optional peers on its second install, even in CI.
  run(dir, "pnpm", "install", "--ignore-scripts", "--no-frozen-lockfile");
}

function checkImports(dir, imports, baseline = []) {
  const code = imports.map((name, i) => `export * as entry${i} from "${name}";`).join("\n");
  writeFileSync(join(dir, "consumer.ts"), code);
  run(dir, process.execPath, "consumer.ts");
  const typecheck = (file) =>
    run(
      dir,
      join(dir, "node_modules/.bin/tsc"),
      "--noEmit",
      // Colour codes would hide "error TS" from the baseline comparison below.
      "--pretty",
      "false",
      "--strict",
      "--skipLibCheck",
      "false",
      "--module",
      "nodenext",
      "--target",
      "es2025",
      "--types",
      "node",
      file,
    );
  if (!baseline.length) return typecheck("consumer.ts");

  // Next and Supabase ship declarations that conflict with TypeScript's DOM types
  // and reference private build modules. Compare against those same peers alone.
  writeFileSync(join(dir, "peers.ts"), baseline.map((name) => `import "${name}";`).join("\n"));
  const diagnostics = (file) => {
    try {
      return typecheck(file);
    } catch (error) {
      if (!error.stdout?.includes("error TS")) throw error;
      return error.stdout;
    }
  };
  return { consumer: diagnostics("consumer.ts"), peers: diagnostics("peers.ts") };
}

function checkUiImports(dir, imports) {
  const consumer = join(dir, "consumer.tsx");
  writeFileSync(consumer, imports.map((name) => `import "${name}";`).join("\n"));
  // Next.js generates a non-strict tsconfig when the app has none.
  for (const strict of [true, false]) {
    run(
      dir,
      join(dir, "node_modules/.bin/tsc"),
      "--noEmit",
      "--strict",
      String(strict),
      "--skipLibCheck",
      "--noUncheckedSideEffectImports",
      "--module",
      strict ? "preserve" : "esnext",
      "--lib",
      "dom,dom.iterable,esnext",
      "--isolatedModules",
      "--moduleResolution",
      "bundler",
      "--target",
      strict ? "es2025" : "es2017",
      "--jsx",
      "react-jsx",
      "--types",
      "node,react,react-dom",
      consumer,
    );
  }
}

describe("npm package rehearsal", () => {
  for (const name of ["ui", "services", "devtools"]) {
    it(`previews and installs the @mystudio/${name} archive`, async (t) => {
      console.log(`Checking @mystudio/${name} in a temporary app…`);
      const dir = mkdtempSync(join(tmpdir(), "package-consumer-"));
      t.after(() => rmSync(dir, { force: true, recursive: true }));
      const folder = join(root, "public-packages", name);
      const source = manifest(folder);
      assert.equal(source.name, `@mystudio/${name}`);
      assert.equal(source.private, undefined);
      assert.equal(source.publishConfig.access, "public");
      const workspace = packCandidate(folder, dir);
      assert.equal(workspace.name, source.name);
      assert.equal(workspace.version, source.version);
      // The candidate drops devDependencies, so workspace-only tooling may stay there.
      assert.deepEqual(localDependencies({ ...workspace, devDependencies: undefined }), []);
      const entries = run(dir, "tar", "-tzf", "package.tgz").trim().split("\n");
      assert.ok(entries.includes("package/LICENSE"));
      assert.ok(!entries.includes("package/dist/biome/README.md"));
      assert.ok(!entries.some((path) => /\/ui-effects\/.*\.json$/.test(path)));
      const pkg = JSON.parse(run(dir, "tar", "-xOzf", "package.tgz", "package/package.json"));
      assert.equal(pkg.name, source.name);
      assert.equal(pkg.version, source.version);
      assert.equal(pkg.private, undefined);
      assert.equal(pkg.publishConfig.access, "public");
      assert.equal(pkg.license, "MIT");
      assert.deepEqual(pkg.exports, workspace.exports);
      assert.deepEqual(pkg.exports, source.publishConfig?.exports ?? source.exports);
      assert.deepEqual(pkg.bin, source.publishConfig?.bin ?? source.bin);
      assert.equal(pkg.scripts, undefined);
      assert.equal(pkg.devDependencies, undefined);
      checkArchive(t, dir, entries, pkg);
      const readme = run(dir, "tar", "-xOzf", "package.tgz", "package/README.md");
      assert.ok(readme.includes(pkg.name));
      assert.doesNotMatch(readme, /workspace:\*|@internal\/|\]\(\.\.\//);
      for (const [, link] of readme.matchAll(/\]\((?!https?:|#)([^)#]+)/g)) {
        assert.ok(entries.includes(`package/${link}`), link);
      }
      assert.deepEqual(localDependencies(pkg), []);
      const preview = previewRelease(dir)[pkg.name];
      assert.ok(preview, `npm did not report ${pkg.name} in its dry run`);
      assert.equal(preview.name, pkg.name);
      assert.equal(preview.version, pkg.version);
      const integrity = () =>
        "sha512-" +
        createHash("sha512")
          .update(readFileSync(join(dir, "package.tgz")))
          .digest("base64");
      assert.equal(integrity(), preview.integrity);
      const workspaceOnly = workspaceOnlyExports[name] ?? [];
      for (const key of workspaceOnly) assert.ok(key in source.exports, `Unknown export ${key}`);
      assert.deepEqual(
        Object.keys(pkg.exports).sort(),
        Object.keys(source.exports)
          .filter((key) => !workspaceOnly.includes(key))
          .sort(),
      );

      t.diagnostic(
        `${pkg.name} · ${Object.keys(pkg.exports).length} exports · ${preview.size} bytes packed · ${preview.unpackedSize} unpacked`,
      );
      if (name === "ui") checkUi(t, dir, entries, pkg, workspace);
      else if (name === "services") checkServices(t, dir, entries, pkg, workspace);
      else await checkTools(t, dir, entries, pkg, workspace, folder);

      assert.equal(integrity(), preview.integrity, "Consumer checks changed the candidate");
      retainCandidate(name, dir);
    });
  }
});

function checkUi(t, dir, entries, pkg, workspace) {
  for (const file of entries) {
    t.assert.match(
      file,
      /^package\/(?:dist\/.*\.(?:js|d\.ts|css)|docs\/styling\.md|CATALOG\.md|LICENSE|README\.md|package\.json)$/,
    );
    t.assert.doesNotMatch(
      file,
      /\/(?:assets\/|story-helpers\/|story-|testing\.|__mocks__\/|__fixtures__\/|__test-utils__\/|__storybook__\/)|\.(?:test|spec|stories|examples|fixtures|figma|mock|mocks)\./,
    );
  }
  const catalog = run(dir, "tar", "-xOzf", "package.tgz", "package/CATALOG.md");
  t.assert.match(catalog, /<!-- BEGIN:component-catalog -->[\s\S]+<!-- END:component-catalog -->/);
  t.assert.match(pkg.storybook.url, /^https:/);
  const peers = ["next", "react", "react-dom", "@types/react", "@types/react-dom"];
  install(
    dir,
    workspace,
    Object.fromEntries(peers.map((name) => [name, workspace.devDependencies[name]])),
  );
  const resolveEntry = createRequire(join(dir, "consumer.tsx")).resolve;
  const imports = Object.keys(pkg.exports).map((key) => pkg.name + key.slice(1));
  t.assert.ok(imports.includes("@mystudio/ui/billing"));
  t.assert.ok(imports.includes("@mystudio/ui/button"));
  t.assert.ok(imports.includes("@mystudio/ui/breadcrumb"));
  t.assert.ok(imports.includes("@mystudio/ui/foundation.css"));
  for (const name of imports) {
    t.assert.ok(readFileSync(resolveEntry(name), "utf8").trim(), name);
  }
  run(
    dir,
    process.execPath,
    "--input-type=module",
    "--eval",
    'import { Breadcrumb } from "@mystudio/ui/breadcrumb"; import { PageHeading } from "@mystudio/ui/page-heading"; if (!Breadcrumb || !PageHeading) process.exit(1);',
  );
  t.assert.match(
    readFileSync(join(dir, "package/dist/actions/button/Button.js"), "utf8"),
    /^"use client"/,
  );
  checkUiImports(dir, imports);
}

function checkServices(t, dir, entries, pkg, workspace) {
  const portable = [
    "auth/config",
    "auth/login",
    "auth/oauth",
    "auth/providers",
    "billing",
    "billing/simulated-order",
    "cache/memory",
    "http",
    "notifications",
    "notifications/client",
    "notifications/worker",
    "notifications/websocket",
    "rate-limiter",
  ];
  const all = [
    ...portable,
    "auth",
    "auth/client",
    "auth/handlers",
    "auth/middleware",
    "auth/server",
    "auth/session",
    "billing/handler",
    "billing/server",
    "billing/stripe",
    "cache",
    "notifications/server",
    "storage",
    "user",
  ];
  t.assert.deepEqual(Object.keys(pkg.exports).sort(), all.map((key) => `./${key}`).sort());
  t.assert.ok(
    entries.every(
      (file) =>
        !file ||
        /^package\/(?:dist\/.*\.(?:js|d\.ts)|CATALOG\.md|LICENSE|README\.md|package\.json)$/.test(
          file,
        ),
    ),
  );
  const catalog = run(dir, "tar", "-xOzf", "package.tgz", "package/CATALOG.md");
  t.assert.match(catalog, /<!-- BEGIN:service-catalog -->[\s\S]+<!-- END:service-catalog -->/);
  const providers = [
    "@supabase/ssr",
    "@supabase/supabase-js",
    "@upstash/redis",
    "next",
    "react",
    "react-dom",
    "stripe",
    "web-push",
  ];
  for (const provider of providers)
    t.assert.equal(pkg.peerDependenciesMeta[provider].optional, true);
  install(dir, workspace);
  run(
    dir,
    process.execPath,
    "--input-type=module",
    "--eval",
    `
      import assert from "node:assert/strict";
      import { createRequire } from "node:module";
      const fromService = createRequire(import.meta.resolve("@mystudio/services/rate-limiter"));
      for (const name of ${JSON.stringify(providers)}) {
        assert.throws(() => fromService.resolve(name), { code: "MODULE_NOT_FOUND" },
          name + " unexpectedly resolved before installing optional peers");
      }
    `,
  );
  checkImports(
    dir,
    portable.map((key) => `${pkg.name}/${key}`),
  );
  install(dir, workspace, {
    ...pkg.peerDependencies,
    "@types/react": workspace.devDependencies["@types/react"],
    "@types/react-dom": workspace.devDependencies["@types/react-dom"],
  });
  const { consumer, peers } = checkImports(
    dir,
    all.map((key) => `${pkg.name}/${key}`),
    ["@supabase/supabase-js", "next/server.js"],
  );
  t.assert.equal(consumer, peers, "Services added type errors beyond its peers");
}

async function checkTools(t, dir, entries, pkg, workspace, folder) {
  t.assert.ok(!entries.some((path) => path.startsWith("package/dist/mystudio/")));
  for (const file of entries) {
    t.assert.match(
      file,
      /^package\/(?:LICENSE|README\.md|package\.json|dist\/(?:.*\.(?:js|d\.ts)|(?:lint|compile\/typescript)\/[^/]+\.json|\.config\/[^/]+|(?:[\w-]+\/)+templates\/.*\.hbs|agents\/skills\/shared\/.*\.(?:md|mjs|yaml)))$/,
    );
  }
  t.assert.ok(!Object.hasOwn(pkg.dependencies, "tsx"));
  const defaults = join(folder, ".config");
  const prefix = "package/dist/.config/";
  const presets = readdirSync(defaults, { withFileTypes: true })
    .filter((entry) => entry.isFile() && entry.name !== ".DS_Store")
    .map((entry) => entry.name);
  t.assert.deepEqual(
    entries
      .filter((path) => path.startsWith(prefix) && !path.slice(prefix.length).includes("/"))
      .sort(),
    presets.map((file) => prefix + file).sort(),
  );
  install(dir, workspace);
  await checkClientCommands(t, dir);
  for (const bin of ["devtools"]) {
    t.assert.match(run(dir, join(dir, "node_modules/.bin", bin), "--help"), /Usage:/);
  }
  t.assert.match(
    run(dir, join(dir, "node_modules/.bin/devtools"), "generate", "agents", "--dry-run"),
    /package-consumer/,
  );
  const duplicateConfig = run(
    dir,
    process.execPath,
    "--eval",
    `import { configFile } from "./node_modules/${pkg.name}/dist/shared/configs.js";
       import { readFileSync } from "node:fs";
       process.stdout.write(readFileSync(configFile("jscpd.json")));`,
  );
  t.assert.equal(duplicateConfig, readFileSync(join(folder, ".config/jscpd.json"), "utf8"));
  checkImports(
    dir,
    Object.keys(pkg.exports)
      .filter((key) => !key.endsWith(".json") && !key.endsWith(".cjs") && key !== "./tsdown")
      .map((key) => pkg.name + key.slice(1)),
  );
  const fromConsumer = createRequire(join(dir, "consumer.cjs"));
  for (const key of Object.keys(pkg.exports).filter((entry) => entry.endsWith(".json"))) {
    const preset = fromConsumer(pkg.name + key.slice(1));
    t.assert.ok(preset.$schema, key);
  }
  const boundaries = fromConsumer(`${pkg.name}/checks/dependency-cruiser.cjs`);
  t.assert.deepEqual(
    boundaries.forbidden.map((rule) => rule.name),
    [],
  );

  const tsc = join(dir, "node_modules/.bin/tsc");
  writeFileSync(
    join(dir, "presets.json"),
    JSON.stringify({
      extends: `${pkg.name}/typescript/react-library.json`,
      include: ["consumer.ts"],
    }),
  );
  const config = JSON.parse(run(dir, tsc, "--project", "presets.json", "--showConfig"));
  t.assert.equal(config.compilerOptions.strict, true);
  t.assert.equal(config.compilerOptions.jsx, "react-jsx");
  t.assert.ok(config.files.some((file) => file.endsWith("/css.d.ts")));

  // Only projects importing the build helper need the optional tsdown peer.
  t.assert.equal(pkg.peerDependenciesMeta.tsdown.optional, true);
  install(dir, workspace, { tsdown: pkg.peerDependencies.tsdown });
  writeFileSync(
    join(dir, "consumer.ts"),
    `import { defineLibraryConfig } from "${pkg.name}/tsdown";
     export default defineLibraryConfig({ platform: "browser" });`,
  );
  run(dir, process.execPath, "consumer.ts");
  run(dir, tsc, "--project", "presets.json");
}
