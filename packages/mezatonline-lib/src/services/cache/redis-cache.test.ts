import { describe, expect, it } from "vitest";

import { RedisCacheClient } from "./redis-cache";

describe("RedisCacheClient", () => {
  it("refuses to connect when credentials are missing and does not echo them", () => {
    expect(() => new RedisCacheClient({ token: "secret-token", url: "" })).toThrow(
      "Redis is not configured.",
    );
    expect(() => new RedisCacheClient({ token: "", url: "https://example.upstash.io" })).toThrow(
      "Redis is not configured.",
    );
  });
});
