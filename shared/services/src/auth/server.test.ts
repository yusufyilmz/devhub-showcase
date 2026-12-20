import { afterEach, describe, expect, it, vi } from "vitest";

import { createClient } from "./server.ts";

const set = vi.hoisted(() => vi.fn());
vi.mock("next/headers.js", () => ({ cookies: async () => ({ getAll: () => [], set }) }));

describe("Supabase verifier cookies", () => {
  afterEach(() => {
    vi.unstubAllEnvs();
    vi.clearAllMocks();
  });
  it.each([
    ["production", true],
    ["development", false],
  ] as const)("sets the expected Secure flag in %s", async (mode, secure) => {
    vi.stubEnv("NODE_ENV", mode);
    const client = await createClient({
      NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fixture",
      NEXT_PUBLIC_SUPABASE_URL: "https://fixture.example.test",
    });
    const { error } = await client.auth.signInWithOAuth({
      options: { skipBrowserRedirect: true },
      provider: "google",
    });
    expect(error).toBeNull();
    const flags = set.mock.calls
      .filter(([name]) => name.endsWith("-code-verifier"))
      .map(([, , options]) => options.secure);
    expect(flags.length).toBeGreaterThan(0);
    expect(flags.every((flag) => flag === secure)).toBe(true);
  });
});
