# Shared test tooling

Private workspace package `devtools` owns reusable fixtures, Storybook helpers, Vitest setup and framework mocks. Keep feature-specific tests beside their implementation.

Exports include `devtools/vitest/setup`, `devtools/mocks/next-font-google`. Include the file extension for other fixture files.

Each workspace `vitest.config.mts` calls one standalone config:

- `devtools/vitest/node.config` — `defineNodeConfig()` for Node packages. Uses `threads` unless you pass `pool`.
- `devtools/vitest/react.config` — `defineReactConfig()` for React packages in jsdom. Uses `vmThreads`.
- `devtools/vitest/next.config` — `defineNextConfig()` for Next.js apps. Adds the `next/font` mocks and uses `vmThreads`.

The pieces they share, such as workspace aliases, timeouts, worker count and the setup file, live in `shared.ts`. `ui` and `services` use them through a dev dependency on devtools; devtools keeps its own config. Pass `nativeFiles` for files that need Node's `registerHooks`, which VM pools lack: they run in a separate `forks` project.

Run `pnpm test` from the repository root. Fixture data is fictional and carries no service credentials. Do not import this package into production application entry points.

Playwright configs import `generateE2EConfig` from `devtools/playwright`. It defaults to desktop Chromium and Pixel 7, finds tests in the app's `e2e` folder, and captures screenshots and traces on failure. Pass app-specific server settings, a base URL, and any overrides as a Playwright config.

Build Studio before running `pnpm test:e2e:devstudio` from the repository root.
