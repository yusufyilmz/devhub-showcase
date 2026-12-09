import { afterEach, describe, expect, it, vi } from "vitest";

import { env } from "./mezatonline";

describe("AppEnv", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("reads the public Supabase settings this repo already uses", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://example.supabase.co");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "publishable");
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBe("https://example.supabase.co");
    expect(env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).toBe("publishable");
  });

  it("treats blank public settings as unset", () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "");
    expect(env.NEXT_PUBLIC_SUPABASE_URL).toBeUndefined();
    expect(env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY).toBeUndefined();
  });

  it("reads server-only settings used by auth and CI", () => {
    vi.stubEnv("MEZATONLINE_AUTH_ORIGIN", "http://127.0.0.1:3100");
    vi.stubEnv("LOCAL_TEST_LOGIN", "true");
    expect(env.MEZATONLINE_AUTH_ORIGIN).toBe("http://127.0.0.1:3100");
    expect(env.LOCAL_TEST_LOGIN).toBe("true");
  });
});
