import { existsSync, readFileSync } from "node:fs";

const root = JSON.parse(readFileSync("package.json", "utf8"));
const scripts = [
  "check",
  "test",
  "test:e2e",
  "build",
  "format",
  "lint:fix",
  "typecheck",
  ...["start", "start:full", "status", "stop", "restart", "migrate"].map(
    (operation) => `devstudio:db:${operation}`,
  ),
];
const paths = [
  "apps/my-dev-studio/package.json",
  "apps/my-dev-studio/supabase/config.toml",
  "apps/storybook-app/package.json",
  "packages/config/package.json",
  "packages/lib/package.json",
  "packages/utils/package.json",
  "packages/billing/package.json",
  "packages/assistant/package.json",
  "packages/i18n/package.json",
  "packages/ui/package.json",
  "packages/auth/package.json",
  "packages/types/package.json",
  "pnpm-workspace.yaml",
  "apps/my-dev-studio/playwright.config.ts",
  ".github/workflows/ci.yml",
];
const missing = [
  ...scripts.filter((name) => !root.scripts[name]).map((name) => `script ${name}`),
  ...paths.filter((path) => !existsSync(path)),
];
if (missing.length) throw new Error(`Workspace assumptions changed: ${missing.join(", ")}`);
console.log(
  `Workspace verified. Use ${root.packageManager}; Node ${root.engines.node}. Read manifests for current commands.`,
);
