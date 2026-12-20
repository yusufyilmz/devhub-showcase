import { describe, expect, it } from "vitest";

import { supabaseConfig, supabaseConfigured } from "./config.ts";

const settings = {
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "publishable",
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
};

describe("SupabaseConfig", () => {
  it("uses the supplied publishable key before the legacy anon key", () => {
    expect(supabaseConfig(settings)).toEqual({
      key: "publishable",
      url: "https://example.supabase.co",
    });
    expect(supabaseConfigured(settings)).toBe(true);
  });

  it("retains compatibility with existing anon-key deployments", () => {
    const legacy = { ...settings, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "" };
    expect(supabaseConfig(legacy).key).toBe("anon-key");
    expect(supabaseConfigured(legacy)).toBe(true);
  });

  it("rejects missing configuration without leaking secrets or falling back to another host", () => {
    const incomplete = { NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "private-test-value" };
    expect(supabaseConfigured(incomplete)).toBe(false);
    expect(
      supabaseConfigured({ NEXT_PUBLIC_SUPABASE_URL: settings.NEXT_PUBLIC_SUPABASE_URL }),
    ).toBe(false);
    expect(() => supabaseConfig(incomplete)).toThrow("Supabase is not configured.");
  });
});
