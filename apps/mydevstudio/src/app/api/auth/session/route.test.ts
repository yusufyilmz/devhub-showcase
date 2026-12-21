import { describe, expect, it, vi } from "vitest";

import { POST } from "./route";

const mock = vi.hoisted(() => ({ allow: vi.fn(async () => false), create: vi.fn() }));
vi.mock("@/env", () => ({ env: { VERCEL_ENV: "production" } }));
vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: vi.fn() }));
vi.mock("@mydevstudio/services/auth/server", () => ({ createClient: mock.create }));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowPasswordSignIn: mock.allow }));

describe("password login", () => {
  it("uses only the platform address and normalized account before provider access", async () => {
    const request = new Request("https://example.test/api/auth/session", {
      body: JSON.stringify({ email: " User@Example.test ", password: "synthetic" }),
      headers: {
        origin: "https://example.test",
        "x-forwarded-for": "192.0.2.1",
        "x-vercel-forwarded-for": "192.0.2.2",
      },
      method: "POST",
    });
    expect((await POST(request)).status).toBe(401);
    expect(mock.allow).toHaveBeenCalledExactlyOnceWith("192.0.2.2", "user@example.test");
    expect(mock.create).not.toHaveBeenCalled();
  });
});
