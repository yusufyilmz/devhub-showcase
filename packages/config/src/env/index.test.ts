import { afterEach, describe, expect, it, vi } from "vitest";

import { createAppEnv, env } from "./index";

describe("shared application environment", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.restoreAllMocks();
  });

  it("reads public Supabase settings and treats an empty legacy key as unset", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://supabase.example.test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "fictional-publishable-key");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_ANON_KEY", "");

    expect(createAppEnv()).toMatchObject({
      NEXT_PUBLIC_SUPABASE_ANON_KEY: undefined,
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fictional-publishable-key",
      NEXT_PUBLIC_SUPABASE_URL: "https://supabase.example.test",
    });
  });

  it("rejects a malformed public Supabase URL", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "not-a-url");
    const report = vi.spyOn(console, "error").mockImplementation(() => undefined);

    expect(() => createAppEnv()).toThrow("Invalid environment variables");
    expect(report).toHaveBeenCalledWith(
      expect.any(String),
      expect.arrayContaining([expect.objectContaining({ path: ["NEXT_PUBLIC_SUPABASE_URL"] })]),
    );
  });

  it("re-reads settings through the shared proxy in tests", () => {
    vi.stubEnv("NEXT_PUBLIC_APP_NAME", "First test name");
    expect(env.NEXT_PUBLIC_APP_NAME).toBe("First test name");

    vi.stubEnv("NEXT_PUBLIC_APP_NAME", "Second test name");
    expect(env.NEXT_PUBLIC_APP_NAME).toBe("Second test name");
  });

  it("uses only a database for the current Supabase project as a fallback", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://studioexampleproject.supabase.co");
    vi.stubEnv("SUPABASE_DB_URL", "");
    for (const uri of [
      "postgresql://postgres@db.studioexampleproject.supabase.co:5432/postgres",
      "postgres://postgres.studioexampleproject@aws-0-test.pooler.supabase.com:6543/postgres",
    ]) {
      vi.stubEnv("DATABASE_URL", uri);
      expect(createAppEnv().SUPABASE_DB_URL).toBe(uri);
    }
    for (const uri of [
      "postgres://postgres@db.anotherproject.supabase.co/postgres",
      "postgres://postgres.anotherproject@aws-0-test.pooler.supabase.com/postgres",
      "postgres://postgres@db.studioexampleproject.supabase.co.invalid/postgres",
      "postgres://postgres.studioexampleproject@aws-0-test.pooler.supabase.com/postgres?host=another",
      "https://db.studioexampleproject.supabase.co/postgres",
    ]) {
      vi.stubEnv("DATABASE_URL", uri);
      expect(createAppEnv().SUPABASE_DB_URL).toBeUndefined();
    }
    vi.stubEnv("SUPABASE_DB_URL", "postgres://localhost:54322/postgres");
    expect(createAppEnv().SUPABASE_DB_URL).toBe("postgres://localhost:54322/postgres");
  });
});
