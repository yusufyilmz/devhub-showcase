const defaults = {
  app: "http://127.0.0.1:3100",
  database: "postgresql://postgres:postgres@127.0.0.1:55322/postgres",
  supabase: "http://127.0.0.1:55321",
};

export function playwrightTestSettings() {
  return {
    app: testAppUrl() ?? defaults.app,
    database: defaultTestDatabaseUrl(),
    supabase: process.env.NEXT_PUBLIC_SUPABASE_URL ?? defaults.supabase,
  };
}

export function defaultTestDatabaseUrl() {
  return (
    process.env.MEZATONLINE_TEST_DATABASE_URL ?? process.env.TEST_DATABASE_URL ?? defaults.database
  );
}

export function requireTestSupabaseAdminKey() {
  const key = testSupabaseAdminKey();
  if (!key)
    throw new Error("Missing MEZATONLINE_TEST_SUPABASE_ADMIN_KEY or TEST_SUPABASE_ADMIN_KEY");
  return key;
}

export function testSupabaseAdminKey() {
  return process.env.MEZATONLINE_TEST_SUPABASE_ADMIN_KEY ?? process.env.TEST_SUPABASE_ADMIN_KEY;
}

export function testMobileScreenshotPath() {
  return process.env.MEZATONLINE_TEST_MOBILE_SCREENSHOT ?? process.env.TEST_MOBILE_SCREENSHOT;
}

export function testAppUrl() {
  return process.env.MEZATONLINE_TEST_APP_URL ?? process.env.TEST_APP_URL;
}

export function testBrowserBinary() {
  return process.env.MEZATONLINE_TEST_BROWSER_BINARY ?? process.env.TEST_BROWSER_BINARY;
}
