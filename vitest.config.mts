import { readFileSync } from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

import { defineConfig } from "vitest/config";

import { storybookTest } from "@storybook/addon-vitest/vitest-plugin";
import { playwright } from "@vitest/browser-playwright";

const dirname = path.dirname(fileURLToPath(import.meta.url));

const unitWorkers = process.env.CI ? 2 : 4;

const testSetup = path.join(dirname, "tools/test/support/vitest-setup.ts");

const databaseTests = [
  "apps/my-fitness-app/tests/persistence.test.ts",
  "packages/billing/src/billing.test.ts",
  "packages/billing/src/schemas/stripe.test.ts",
  "packages/lib/src/db/rls/**/*.test.ts",
  "packages/lib/src/repositories/notifications/index.test.ts",
];

function exportAliases(folder: string) {
  const metadata = JSON.parse(
    readFileSync(new URL(`./packages/${folder}/package.json`, import.meta.url), "utf8"),
  ) as {
    name: string;
    exports: Record<string, string | { default?: string; import?: string }>;
  };

  return Object.entries(metadata.exports).flatMap(([key, target]) => {
    const resolved = typeof target === "string" ? target : (target.import ?? target.default);

    if (!resolved) return [];

    const publicPath = key === "." ? metadata.name : `${metadata.name}/${key.slice(2)}`;

    const escaped = publicPath.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace("\\*", "(.+)");

    return [
      {
        find: new RegExp(`^${escaped}$`),
        replacement: fileURLToPath(
          new URL(`./packages/${folder}/${resolved}`, import.meta.url),
        ).replace("*", "$1"),
      },
    ];
  });
}

export default defineConfig({
  // Fast JSX transformation using Oxc.
  oxc: {
    jsx: {
      runtime: "automatic",
    },
  },

  plugins: [
    {
      load(id) {
        if (id.endsWith(".hbs")) {
          return `export default ${JSON.stringify(readFileSync(id, "utf8"))}`;
        }

        if (id.endsWith(".css")) {
          return "";
        }

        return null;
      },
      name: "cv-handlebars-source",
    },
  ],

  resolve: {
    alias: [
      {
        find: "@fixtures",
        replacement: fileURLToPath(new URL("./tools/test/fixtures", import.meta.url)),
      },
      {
        find: "next/font/google",
        replacement: fileURLToPath(
          new URL("./tools/test/mocks/next-font-google.ts", import.meta.url),
        ),
      },
      {
        find: "next/font/local",
        replacement: fileURLToPath(
          new URL("./tools/test/mocks/next-font-local.ts", import.meta.url),
        ),
      },
      {
        find: "@/app",
        replacement: fileURLToPath(new URL("./apps/my-dev-studio/app", import.meta.url)),
      },

      ...[
        "assistant",
        "auth",
        "billing",
        "calendar",
        "config",
        "env",
        "i18n",
        "lib",
        "notifications",
        "runtime",
        "ui",
        "utils",
      ].flatMap(exportAliases),
    ],
    tsconfigPaths: true,
  },

  test: {
    coverage: {
      include: [
        "packages/lib/src/services/portfolio/index.ts",
        "packages/lib/src/services/portfolio/formatter.ts",
        "packages/lib/src/services/portfolio/resource-manager.ts",
        "packages/lib/src/repositories/portfolio/**",
        "packages/utils/src/date/**",
        "packages/assistant/src/services/formatter/**",
      ],
      provider: "v8",
    },

    projects: [
      // Fast, parallel unit tests.
      {
        extends: true,

        test: {
          environment: "node",

          exclude: ["**/.next/**", "**/dist/**", "**/node_modules/**", ...databaseTests],
          fileParallelism: true,
          hookTimeout: 30_000,

          include: [
            "packages/**/*.test.{ts,tsx}",
            "apps/**/*.test.{ts,tsx}",
            "tools/**/*.test.{ts,tsx}",
          ],
          isolate: true,
          maxWorkers: unitWorkers,
          name: "unit",

          pool: "threads",

          setupFiles: [testSetup],

          testTimeout: 30_000,
        },
      },

      // Serial database integration tests.
      {
        extends: true,

        test: {
          environment: "node",
          fileParallelism: false,
          hookTimeout: 30_000,

          include: databaseTests,
          isolate: false,
          maxWorkers: 1,
          name: "pglite",

          pool: "forks",
          // Its own group: maxWorkers differs from "unit", so it runs after the default group (0).
          sequence: { groupOrder: 1 },

          setupFiles: [testSetup],

          testTimeout: 30_000,
        },
      },

      // Real Chromium browser tests for Storybook.
      {
        extends: true,

        plugins: [
          storybookTest({
            configDir: path.join(dirname, "apps/storybook-app/.storybook"),
          }),
        ],

        test: {
          browser: {
            enabled: true,
            headless: true,

            instances: [
              {
                browser: "chromium",
              },
            ],

            provider: playwright({}),
          },
          name: "storybook",
        },
      },
    ],
  },
});
