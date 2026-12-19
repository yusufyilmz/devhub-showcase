// Environment for the fixture-backed Studio used by the Playwright suites.
//
// `NEXT_PUBLIC_*` values are inlined by `next build`, so they must be set when
// the app is built (`pnpm --filter my-dev-studio build:e2e`), not only when it
// starts. A plain `next build` takes them from `.env*` files instead and the
// app then talks to the real Supabase project, so every signed-in test lands
// on the login page.
export const fixturePublicEnv = {
  NEXT_PUBLIC_SITE_URL: "http://localhost:3100",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "e2e-public-placeholder",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "e2e-public-placeholder",
  NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:3101",
};

// Server-only values, read at runtime by `next start`.
export const fixtureServerEnv = {
  ...fixturePublicEnv,
  CRON_SECRET: "fixture-only-scheduler-secret-32-characters",
  DATABASE_URL: "",
  OPENAI_API_KEY: "",
  PAGEFORGE_BUILDER: "true",
  REDIS_TOKEN: "",
  REDIS_URL: "",
  SUPABASE_DB_URL: "",
  SUPABASE_SERVICE_ROLE_KEY: "fixture-scheduler-service",
  WEB_PUSH_PRIVATE_KEY: "",
  WEB_PUSH_PUBLIC_KEY: "",
  WEB_PUSH_SUBJECT: "",
};
