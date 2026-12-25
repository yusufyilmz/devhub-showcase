import { describe, expect, it, vi } from "vitest";

import { sessionClient } from "./session";

vi.mock(
  import("@/env"),
  () =>
    ({
      env: {
        MYDEVPORTFOLIO_ORIGIN: "https://author.example.test",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fixture",
        NEXT_PUBLIC_SUPABASE_URL: "https://identity.example.test",
      },
    }) as any,
);

describe("author session cookies", () => {
  it("uses a separate host-only cookie for the provider handshake", async () => {
    const written: { name: string; options: { domain?: string } }[] = [];
    const client = sessionClient({
      getAll: () => [{ name: "sb-identity-auth-token", value: "unrelated" }],
      setAll: (cookies) => {
        for (const { name, options } of cookies) written.push({ name, options });
      },
    });
    const result = await client.auth.signInWithOAuth({
      options: { skipBrowserRedirect: true },
      provider: "google",
    });
    expect(result.error).toBeNull();
    expect(written.length).toBeGreaterThan(0);
    for (const { name, options } of written) {
      expect(name).toMatch(/^mydevportfolio-auth-token-/);
      expect(options).toMatchObject({ httpOnly: true, path: "/", sameSite: "lax", secure: true });
      expect(options.domain).toBeUndefined();
    }
  });
});
