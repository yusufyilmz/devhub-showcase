import { readFileSync } from "node:fs";

import { describe, expect, it } from "vitest";

import { PGlite } from "@electric-sql/pglite";

import { reservedPagePaths } from "../../schemas/page/pageforge";

const migration = readFileSync(
  new URL("../../../../../supabase/migrations/20261204093000_handle_claims.sql", import.meta.url),
  "utf8",
);
const integrity = readFileSync(
  new URL(
    "../../../../../supabase/migrations/20261204100200_handle_path_integrity.sql",
    import.meta.url,
  ),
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
      handle text unique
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
    create table public.site_pages(id uuid primary key default gen_random_uuid(), site_id uuid references public.sites(id), slug text, unique(site_id,slug));
    create table private.pageforge_collections(site_id uuid references public.sites(id), slug text, primary key(site_id,slug));
    create table private.pageforge_path_claims(site_id uuid references public.sites(id), path text, page_id uuid references public.site_pages(id), primary key(site_id,path));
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
        ${integrity}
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

  it("retains the original claim as an alias when a site is renamed", async () => {
    const db = await database();
    try {
      await db.exec(`
        ${migration}
        ${integrity}
        insert into public.sites (owner_id, handle) values ('${alice}', 'kitchen');
        update public.sites set handle = 'bistro' where handle = 'kitchen';
      `);
      await expect(
        db.exec(`insert into public.portfolio_profiles values ('cv-1', '${bob}', 'kitchen')`),
      ).rejects.toMatchObject({ code: "23505" });
      const { rows } = await db.query<{ handle: string; kind: string }>(
        "select handle, kind from private.handle_claims order by handle",
      );
      expect(rows).toEqual([
        { handle: "bistro", kind: "site" },
        { handle: "kitchen", kind: "site" },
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
        ${integrity}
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

  it("shares page, collection and app-default paths inside a site while allowing the same path on another site", async () => {
    const db = await database();
    try {
      await db.exec(`${migration} ${integrity}`);
      const { rows } = await db.query<{ id: string }>(
        `insert into public.sites(owner_id) values ('${alice}'),('${bob}') returning id`,
      );
      const [first, second] = rows;
      if (!first || !second) throw new Error("Missing fixture sites");
      await db.query(
        "insert into public.site_pages(site_id,slug) values($1,'calendar'),($2,'calendar')",
        [first.id, second.id],
      );
      await expect(
        db.query("insert into private.pageforge_collections values($1,'calendar')", [first.id]),
      ).rejects.toMatchObject({ code: "23505" });
      await db.query("insert into private.pageforge_collections values($1,'boards')", [first.id]);
      await expect(
        db.query("insert into public.site_pages(site_id,slug) values($1,'boards')", [first.id]),
      ).rejects.toMatchObject({ code: "23505" });
    } finally {
      await db.close();
    }
  });

  it("rejects a page or collection taking another page's retained published path", async () => {
    const db = await database();
    try {
      await db.exec(`${migration} ${integrity}`);
      const {
        rows: [site],
      } = await db.query<{ id: string }>(
        `insert into public.sites(owner_id) values ('${alice}') returning id`,
      );
      if (!site) throw new Error("Missing fixture site");
      const {
        rows: [page],
      } = await db.query<{ id: string }>(
        "insert into public.site_pages(site_id,slug) values($1,'team') returning id",
        [site.id],
      );
      if (!page) throw new Error("Missing fixture page");
      await db.query("insert into private.pageforge_path_claims values($1,'about',$2)", [
        site.id,
        page.id,
      ]);
      await expect(
        db.query("insert into public.site_pages(site_id,slug) values($1,'about')", [site.id]),
      ).rejects.toMatchObject({ code: "23505" });
      await expect(
        db.query("insert into private.pageforge_collections values($1,'about')", [site.id]),
      ).rejects.toMatchObject({ code: "23505" });
      await db.query("update public.site_pages set slug='about' where id=$1", [page.id]);
    } finally {
      await db.close();
    }
  });

  it("reports legacy path collisions before installing the new rules", async () => {
    const db = await database();
    try {
      await db.exec(migration);
      const {
        rows: [site],
      } = await db.query<{ id: string }>(
        `insert into public.sites(owner_id,handle) values ('${alice}','legacy-site') returning id`,
      );
      if (!site) throw new Error("Missing fixture site");
      await db.query("insert into public.site_pages(site_id,slug) values($1,'calendar')", [
        site.id,
      ]);
      await db.query("insert into private.pageforge_collections values($1,'calendar')", [site.id]);
      await expect(db.exec(integrity)).rejects.toThrow(/Resolve site path collisions/);
    } finally {
      await db.close();
    }
  });

  it("rejects every reserved locale and compatibility path for pages and collections", async () => {
    const db = await database();
    try {
      await db.exec(`${migration} ${integrity}`);
      const {
        rows: [site],
      } = await db.query<{ id: string }>(
        `insert into public.sites(owner_id) values ('${alice}') returning id`,
      );
      if (!site) throw new Error("Missing fixture site");
      for (const path of reservedPagePaths) {
        await expect(
          db.query("insert into public.site_pages(site_id,slug) values($1,$2)", [site.id, path]),
          path,
        ).rejects.toMatchObject({ code: "23505" });
        await expect(
          db.query("insert into private.pageforge_collections values($1,$2)", [site.id, path]),
          path,
        ).rejects.toMatchObject({ code: "23505" });
      }
    } finally {
      await db.close();
    }
  });
});
