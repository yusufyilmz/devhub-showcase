# Shared test tooling

Private workspace package `@internal/test` owns reusable fixtures, Storybook helpers, Vitest setup and framework mocks. Keep feature-specific tests beside their implementation.

Exports include `@internal/test/setup`, `@internal/test/mocks/next-font-google` and fixture files under `@internal/test/fixtures/*`. Give each TypeScript fixture its own export, such as `@internal/test/fixtures/page-profile`. Include the file extension for other fixture files.

Run `pnpm test` from the repository root. Fixture data is fictional and carries no service credentials. Do not import this package into production application entry points.

Playwright configs import `generateE2EConfig` from `@internal/test/playwright`. It defaults to desktop Chromium and Pixel 7, finds tests in the app's `e2e` folder, and captures screenshots and traces on failure. Pass app-specific server settings, a base URL, and any overrides as a Playwright config.

Build Studio before running `pnpm test:e2e:devstudio` from the repository root.
