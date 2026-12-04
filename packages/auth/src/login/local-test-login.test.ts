import { afterEach, describe, expect, it, vi } from "vitest";

import { localTestLoginCredentials, localTestLoginEnabled } from "./local-test-login";

const base = {
  LOCAL_TEST_EMAIL: "pilot@mezatonline.test",
  LOCAL_TEST_LOGIN: "true",
  LOCAL_TEST_PASSWORD: "secret",
  NEXT_PUBLIC_SUPABASE_URL: "http://127.0.0.1:55321",
  NODE_ENV: "development" as const,
};

describe("localTestLoginEnabled", () => {
  afterEach(() => vi.unstubAllEnvs());

  it("is enabled for loopback Supabase in development when opted in", () => {
    expect(localTestLoginEnabled(base)).toBe(true);
    expect(
      localTestLoginEnabled({ ...base, NEXT_PUBLIC_SUPABASE_URL: "http://localhost:54321" }),
    ).toBe(true);
  });

  it("stays off outside development or without opt-in", () => {
    expect(localTestLoginEnabled({ ...base, NODE_ENV: "production" })).toBe(false);
    expect(localTestLoginEnabled({ ...base, NODE_ENV: "test" })).toBe(false);
    expect(localTestLoginEnabled({ ...base, LOCAL_TEST_LOGIN: "false" })).toBe(false);
  });

  it("rejects hosted or invalid Supabase URLs", () => {
    expect(
      localTestLoginEnabled({ ...base, NEXT_PUBLIC_SUPABASE_URL: "https://project.supabase.co" }),
    ).toBe(false);
    expect(
      localTestLoginEnabled({
        ...base,
        NEXT_PUBLIC_SUPABASE_URL: "http://localhost.evil.example",
      }),
    ).toBe(false);
  });
});

describe("localTestLoginCredentials", () => {
  it("returns credentials when enabled and configured", () => {
    expect(localTestLoginCredentials(base)).toEqual({
      email: "pilot@mezatonline.test",
      password: "secret",
    });
  });

  it("returns null when email or password is missing", () => {
    expect(localTestLoginCredentials({ ...base, LOCAL_TEST_EMAIL: "" })).toBeNull();
    expect(localTestLoginCredentials({ ...base, LOCAL_TEST_PASSWORD: "" })).toBeNull();
  });
});
