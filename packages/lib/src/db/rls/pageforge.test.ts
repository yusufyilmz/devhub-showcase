import { readFileSync } from "node:fs";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { PGlite } from "@electric-sql/pglite";

import { createPgliteFromTemplate } from "@shared/test/support/pglite-template";

const owner = "10000000-0000-4000-8000-000000000001";
const other = "10000000-0000-4000-8000-000000000002";
const site = "20000000-0000-4000-8000-000000000001";
const second = "20000000-0000-4000-8000-000000000002";
const page = "30000000-0000-4000-8000-000000000001";
const anotherPage = "30000000-0000-4000-8000-000000000002";
const section = "40000000-0000-4000-8000-000000000001";
const placement = "50000000-0000-4000-8000-000000000001";
const request = "60000000-0000-4000-8000-000000000001";
const staleRequest = "60000000-0000-4000-8000-000000000002";

const settings = {
  homePageId: null,
  navigation: [],
  schemaVersion: 1,
  theme: "system",
  title: "Studio",
};
const emptyPage = { layout: "flow", placements: [], schemaVersion: 1, title: "Home" };
const textSection = { body: "Hello", kind: "text", schemaVersion: 1 };
const editedPage = {
  ...emptyPage,
  placements: [
    {
      id: placement,
      presentation: { surface: "plain", variant: "prose", width: "reading" },
      region: "main",
      sectionId: section,
      visible: true,
    },
  ],
};

describe("PageForge database boundary", () => {
  let db: PGlite;

  async function signIn(id: string) {
    await db.exec("reset role");
    await db.query("select set_config('request.jwt.claim.sub', $1, false)", [id]);
    await db.exec("set role authenticated");
  }

  function save(
    id = request,
    revision = 1,
    target = page,
    document = editedPage,
    body = textSection,
    command = "save",
  ) {
    return db.query<{ data: { revision: number } }>(
      "select public.save_site_page($1, $2, $3, $4, $5, $6::jsonb, $7::jsonb) as data",
      [
        site,
        target,
        revision,
        id,
        { command },
        document,
        JSON.stringify([{ document: body, id: section }]),
      ],
    );
  }

  beforeEach(async () => {
    db = await createPgliteFromTemplate("pageforge", seedDatabase);
    await signIn(owner);
  });

  async function seedDatabase(template: PGlite) {
    db = template;
    await db.exec(`
      create schema auth;
      create schema private;
      create role anon;
      create role authenticated;
      create role service_role;
      grant usage on schema auth to authenticated;
      create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
      $$;
    `);
    await db.query("insert into auth.users values ($1), ($2)", [owner, other]);
    const migration = "supabase/migrations/20261202090000_pageforge_drafts.sql";
    const atomic = "supabase/migrations/20261202090100_pageforge_atomic_save.sql";
    // Apply the same migrations that a disposable Supabase project uses.
    await db.exec(readFileSync(migration, "utf8"));
    await db.exec(readFileSync(atomic, "utf8"));
    await signIn(owner);
    await db.query(
      "insert into public.sites(id, handle, settings) values ($1, 'demo', $3), ($2, 'other-site', $3)",
      [site, second, settings],
    );
    await db.query(
      "insert into public.site_pages(id, site_id, owner_id, slug, document) values ($1, $2, $3, 'home', $5), ($4, $2, $3, 'about', $5)",
      [page, site, owner, anotherPage, emptyPage],
    );
    await db.exec("reset role");
    await db.exec(
      readFileSync("supabase/migrations/20261202090200_pageforge_page_management.sql", "utf8"),
    );
    await signIn(owner);
    await db.query("update public.sites set settings=$1 where id=$2", [
      { ...settings, homePageId: page, navigation: [page, anotherPage] },
      site,
    ]);
  }

  afterEach(async () => {
    await db.close();
  });

  it("isolates drafts and denies foreign writes, duplicate keys, and mismatched parent rows", async () => {
    expect((await db.query("select id from public.site_pages")).rows).toHaveLength(2);
    await db.query("update public.sites set settings = $1 where id = $2", [
      { ...settings, title: "Updated" },
      site,
    ]);
    await expect(
      db.query("insert into public.sites(handle, settings) values ('demo', $1)", [settings]),
    ).rejects.toMatchObject({ code: "23505" });
    await expect(
      db.query("select public.manage_site_page($1, 'create', null, 'Duplicate Home', 'home')", [
        site,
      ]),
    ).rejects.toMatchObject({ code: "23505" });
    await db.exec("reset role");
    await expect(
      db.query(
        "insert into public.site_sections(id, site_id, page_id, owner_id, document) values ($1,$2,$3,$4,$5)",
        [section, second, page, owner, textSection],
      ),
    ).rejects.toMatchObject({ code: "23503" });
    await signIn(other);
    expect((await db.query("select id from public.sites")).rows).toHaveLength(0);
    expect(
      (
        await db.query("update public.sites set settings = $1 where id = $2 returning id", [
          settings,
          site,
        ])
      ).rows,
    ).toHaveLength(0);
    await expect(
      db.query("select public.manage_site_page($1, 'create', null, 'Foreign', 'foreign')", [site]),
    ).rejects.toMatchObject({ code: "P0002" });
    await expect(save()).rejects.toMatchObject({ code: "P0002" });
    await db.exec("reset role; set role anon");
    await expect(db.query("select * from public.site_sections")).rejects.toMatchObject({
      code: "42501",
    });
  });

  it("saves exact snapshots, rejects stale saves, and replays the original request", async () => {
    expect((await save()).rows[0]?.data).toEqual({ revision: 2 });
    await expect(save(staleRequest)).rejects.toMatchObject({ code: "40001" });
    await expect(save(request, 1, page, editedPage, textSection, "changed")).rejects.toMatchObject({
      code: "23505",
    });
    expect((await save()).rows[0]?.data).toEqual({ revision: 2 });
    expect(
      (await db.query("select revision from public.site_pages where id = $1", [page])).rows,
    ).toEqual([{ revision: 2 }]);
    expect((await db.query("select document from public.site_sections")).rows).toEqual([
      { document: textSection },
    ]);
    expect(
      (await db.query("select revision, document, sections from public.site_page_revisions")).rows,
    ).toEqual([
      { document: editedPage, revision: 2, sections: [{ document: textSection, id: section }] },
    ]);
  });

  it("rolls back a cross-page section claim and disables direct content updates", async () => {
    await save();
    await expect(save(staleRequest, 1, anotherPage)).rejects.toMatchObject({ code: "23505" });
    await expect(
      db.query("update public.site_pages set document = $1 where id = $2", [
        editedPage,
        anotherPage,
      ]),
    ).rejects.toMatchObject({ code: "42501" });
    expect(
      (await db.query("select revision from public.site_pages where id = $1", [anotherPage])).rows,
    ).toEqual([{ revision: 1 }]);
    expect((await db.query("select page_id from public.site_sections")).rows).toEqual([
      { page_id: page },
    ]);
  });
  it("assigns the first blank homepage and preserves navigation through rename, copy and archive", async () => {
    const first = await db.query<{ id: string }>(
      "select public.manage_site_page($1, 'create', null, 'Start', 'start') as id",
      [second],
    );
    const newHome = first.rows[0]?.id;
    expect(
      (
        await db.query("select settings->>'homePageId' as home from public.sites where id=$1", [
          second,
        ])
      ).rows,
    ).toEqual([{ home: newHome }]);
    await save();
    await db.query("select public.manage_site_page($1, 'rename', $2, 'Company', 'company')", [
      site,
      anotherPage,
    ]);
    expect(
      (
        await db.query("select settings->'navigation' as links from public.sites where id=$1", [
          site,
        ])
      ).rows,
    ).toEqual([{ links: [page, anotherPage] }]);
    const copy = await db.query<{ id: string }>(
      "select public.manage_site_page($1, 'duplicate', $2, 'Home copy', 'home-copy') as id",
      [site, page],
    );
    const copied = await db.query<{ id: string; document: unknown }>(
      "select id, document from public.site_sections where page_id=$1",
      [copy.rows[0]?.id],
    );
    expect(copied.rows).toHaveLength(1);
    expect(copied.rows[0]?.document).toEqual(textSection);
    expect(copied.rows[0]?.id).not.toBe(section);
    await expect(
      db.query("select public.manage_site_page($1, 'archive', $2)", [site, page]),
    ).rejects.toMatchObject({ code: "22023" });
    await db.query("select public.manage_site_page($1, 'archive', $2, null, null, $3)", [
      site,
      page,
      anotherPage,
    ]);
    const persisted = await db.query(
      "select settings->>'homePageId' as home, settings->'navigation' as links from public.sites where id=$1",
      [site],
    );
    expect(persisted.rows).toEqual([{ home: anotherPage, links: [anotherPage] }]);
    expect(
      (await db.query("select revision from public.site_page_revisions where page_id=$1", [page]))
        .rows,
    ).toEqual([{ revision: 2 }]);
    await expect(save(staleRequest, 2)).rejects.toMatchObject({ code: "P0002" });
  });
});
