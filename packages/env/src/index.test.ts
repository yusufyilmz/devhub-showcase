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
});
