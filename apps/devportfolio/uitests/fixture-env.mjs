// Fixed local hosts. The two apps deliberately use different hostnames.
export const fixtureEnv = {
  MYDEVPORTFOLIO_ORIGIN: "http://127.0.0.1:3102",
  MYDEVSTUDIO_ORIGIN: "http://localhost:3100",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "e2e-public-placeholder",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "e2e-public-placeholder",
  NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:3101",
  NEXT_TELEMETRY_DISABLED: "1",
  REDIS_TOKEN: "",
  REDIS_URL: "",
  STUDIO_PUBLICATION_SCHEDULER_ENABLED: "true",
  SUPABASE_SERVICE_ROLE_KEY: "fixture-scheduler-service",
};
