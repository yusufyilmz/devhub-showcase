import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { PGlite } from "@electric-sql/pglite";

const migration = readFileSync(
  new URL("../../../../../supabase/migrations/20261204093000_handle_claims.sql", import.meta.url),
  "utf8",
);

const alice = "11111111-1111-4111-8111-111111111111";
const bob = "22222222-2222-4222-8222-222222222222";

async function database() {
  const db = new PGlite();
  await db.exec(`
    create role anon;
    create role authenticated;
    create schema private;
    create schema auth;
    create table auth.users (id uuid primary key);
    insert into auth.users values ('${alice}'), ('${bob}');
    create table public.sites (
      id uuid primary key default gen_random_uuid(),
      owner_id uuid not null references auth.users(id),
      handle text not null unique
    );
    create table public.portfolio_profiles (
      id text primary key,
      owner_id uuid references auth.users(id),
      username text not null unique
    );
    create table private.portfolio_username_aliases (
      username text primary key,
      profile_id text not null references public.portfolio_profiles(id)
    );
  `);
  return db;
}

describe("handle claim registry", () => {
  it("lets one owner claim a name and rejects another owner's claim across sources", async () => {
    const db = await database();
    try {
      await db.exec(`
        insert into public.portfolio_profiles values ('main', '${alice}', 'olive');
        ${migration}
        insert into public.sites (owner_id, handle) values ('${alice}', 'kitchen');
      `);
      await expect(
        db.exec(`insert into public.sites (owner_id, handle) values ('${bob}', 'olive')`),
      ).rejects.toThrow();
      await expect(
        db.exec(`insert into public.sites (owner_id, handle) values ('${bob}', 'kitchen')`),
      ).rejects.toThrow();
    } finally {
      await db.close();
    }
  });

  it("releases a site's old name when the site is renamed", async () => {
    const db = await database();
    try {
      await db.exec(`
        ${migration}
        insert into public.sites (owner_id, handle) values ('${alice}', 'kitchen');
        update public.sites set handle = 'bistro' where handle = 'kitchen';
        insert into public.portfolio_profiles values ('cv-1', '${bob}', 'kitchen');
      `);
      const { rows } = await db.query<{ handle: string; kind: string }>(
        "select handle, kind from private.handle_claims order by handle",
      );
      expect(rows).toEqual([
        { handle: "bistro", kind: "site" },
        { handle: "kitchen", kind: "portfolio" },
      ]);
    } finally {
      await db.close();
    }
  });

  it("refuses reserved names and aliases that belong to another owner", async () => {
    const db = await database();
    try {
      await db.exec(`
        insert into public.portfolio_profiles values ('main', '${alice}', 'yusuf');
        insert into public.portfolio_profiles values ('cv-2', '${bob}', 'samir');
        ${migration}
      `);
      await expect(
        db.exec(`insert into public.sites (owner_id, handle) values ('${bob}', 'studio')`),
      ).rejects.toThrow();
      await expect(
        db.exec(`insert into private.portfolio_username_aliases values ('yusuf', 'cv-2')`),
      ).rejects.toThrow();
    } finally {
      await db.close();
    }
  });
});
