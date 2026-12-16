import { readFile } from "node:fs/promises";

import { describe, expect, it } from "vitest";

import { PGlite } from "@electric-sql/pglite";

const owner = "10000000-0000-4000-8000-000000000001";
const other = "10000000-0000-4000-8000-000000000002";
const preferences = "public.studio_account_preferences";

describe("companion activity migration", () => {
  it("permits bounded history without expanding other settings or bypassing owner policies", async () => {
    const db = new PGlite();
    try {
      await db.exec(`
        create role anon; create role authenticated;
        create schema auth; grant usage on schema auth to authenticated;
        create table auth.users(id uuid primary key);
        insert into auth.users values ('${owner}'), ('${other}');
        create function auth.uid() returns uuid language sql stable as $$
          select current_setting('request.uid')::uuid $$;
        create function auth.jwt() returns jsonb language sql stable as $$
          select current_setting('request.jwt')::jsonb $$;
      `);
      for (const migration of [
        "20261113090000_studio_account_preferences",
        "20261204094000_locale_preference",
        "20261217100000_companion_activity_preferences",
      ]) {
        await db.exec(
          await readFile(new URL(`../migrations/${migration}.sql`, import.meta.url), "utf8"),
        );
      }
      await db.exec(`set role authenticated; set request.uid = '${owner}'; set request.jwt = '{}'`);
      const read = Array.from({ length: 100 }, (_, n) => String(n).padStart(64, "0"));
      const activity = { read, until: 123, updatedAt: 1 };
      const insert = (key: string, value: unknown) =>
        db.query(`insert into ${preferences} values ($1,$2,$3)`, [
          owner,
          key,
          JSON.stringify(value),
        ]);
      await expect(insert("activity:studio", "x".repeat(7169))).rejects.toMatchObject({
        code: "23514",
      });
      await expect(insert("mode", "x".repeat(513))).rejects.toMatchObject({ code: "23514" });
      await expect(insert("activity:another", {})).rejects.toMatchObject({ code: "23514" });
      await insert("activity:studio", activity);
      const rows = () => db.query(`select value from ${preferences}`);
      expect((await rows()).rows).toEqual([{ value: activity }]);
      await db.exec(`set request.jwt = '{"is_anonymous":true}'`);
      expect((await rows()).rows).toHaveLength(0);
      await db.exec(`set request.uid = '${other}'; set request.jwt = '{}'`);
      expect((await rows()).rows).toHaveLength(0);
      await expect(insert("activity:studio", activity)).rejects.toMatchObject({ code: "42501" });
    } finally {
      await db.close();
    }
  }, 30000);
});
