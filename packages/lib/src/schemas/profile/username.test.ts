import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { reservedUsernames, usernameSchema } from "./username";

const migration = readFileSync(
  new URL(
    "../../../../../supabase/migrations/20261204090000_reserved_handles.sql",
    import.meta.url,
  ),
  "utf8",
);

describe("Username", () => {
  it("rejects reserved, malformed, and path injection usernames and normalizes names", () => {
    for (const value of [
      "admin",
      "api",
      "studio",
      "portfolios",
      "reviews",
      "auth",
      "tr",
      "en",
      "fonts",
      "s",
      "../alice",
      "alice/edit",
      "alice.pdf",
      "-alice",
      "alice--smith",
      "ab",
      "a".repeat(51),
    ])
      expect(usernameSchema.safeParse(value).success).toBe(false);
    expect(usernameSchema.parse(" Alice-Smith ")).toBe("alice-smith");
  });

  it("keeps the database reserved list identical to the application list", () => {
    for (const name of reservedUsernames) expect(migration).toContain(`'${name}'`);
    const sqlNames = [...migration.matchAll(/'([a-z]+)'/g)].map((match) => match[1]);
    const unique = new Set(sqlNames);
    for (const name of unique) {
      if (name === "pg" || name === "public") continue;
      expect(reservedUsernames as readonly string[]).toContain(name);
    }
  });
});
