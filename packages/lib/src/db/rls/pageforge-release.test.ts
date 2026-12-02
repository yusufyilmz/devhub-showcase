import { readFileSync } from "node:fs";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import { PGlite } from "@electric-sql/pglite";

const owner = "11111111-1111-4111-8111-111111111111";
const other = "22222222-2222-4222-8222-222222222222";
const png =
  "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+jR1kAAAAASUVORK5CYII=";

describe("PageForge public releases", () => {
  let db: PGlite;
  let site: string;
  let home: string;
  let about: string;
  function query<T>(sql: string, params: unknown[] = []) {
    return db.query<{ value: T }>(sql, params).then(({ rows }) => rows[0]?.value);
  }
  async function session(id?: string) {
    await db.exec("reset role");
    await db.query("select set_config('request.jwt.claim.sub', $1, false)", [id ?? ""]);
    await db.exec(id ? "set role authenticated" : "set role anon");
  }
  const review = () =>
    query<string>("select public.pageforge_release_review($1)->>'token' as value", [site]);
  const change = (kind: string, token?: string, id = crypto.randomUUID(), release?: string) =>
    query<{ releaseId: string | null }>(
      "select public.pageforge_change_release($1,$2,$3,$4,$5) as value",
      [site, kind, token, id, release ?? null],
    );
  const read = (path = "") =>
    query<{ content: unknown; path: string } | null>(
      "select public.pageforge_read_release('demo-site',$1) as value",
      [path],
    );
  function save(revision: number, heading: string, assetId?: string) {
    const id = "44444444-4444-4444-8444-444444444444";
    const section = {
      heading,
      kind: "hero",
      schemaVersion: 1,
      ...(assetId ? { image: { alt: "Fixture", assetId } } : {}),
    };
    return query("select public.save_site_page($1,$2,$3,$4,$5,$6::jsonb,$7::jsonb) as value", [
      site,
      home,
      revision,
      crypto.randomUUID(),
      { operation: "fixture-save" },
      {
        layout: "flow",
        placements: [
          {
            id,
            presentation: { surface: "plain", variant: "stacked", width: "contained" },
            region: "hero",
            sectionId: id,
            visible: true,
          },
        ],
        schemaVersion: 1,
        seo: { description: heading },
        title: "Home",
      },
      JSON.stringify([{ document: section, id }]),
    ]);
  }
  beforeEach(async () => {
    db = new PGlite();
    await db.exec(`
      create schema auth; create schema private; create role anon; create role authenticated;
      grant usage on schema auth to authenticated;
      create table auth.users(id uuid primary key);
      create function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
      $$;
    `);
    await db.query("insert into auth.users values ($1),($2)", [owner, other]);
    for (const migration of [
      "090000_pageforge_drafts",
      "090100_pageforge_atomic_save",
      "090200_pageforge_page_management",
      "090300_pageforge_media",
      "090400_pageforge_releases",
      "090500_pageforge_templates",
    ]) {
      await db.exec(readFileSync(`supabase/migrations/20261202${migration}.sql`, "utf8"));
    }
    await session(owner);
    site = (await query<string>(
      "insert into public.sites(handle,settings) values ('demo-site',$1) returning id as value",
      [
        {
          homePageId: null,
          navigation: [],
          schemaVersion: 1,
          theme: "system",
          title: "Fixture site",
        },
      ],
    ))!;
    home = (await query<string>(
      "select public.manage_site_page($1,'create',null,'Home','home') as value",
      [site],
    ))!;
    about = (await query<string>(
      "select public.manage_site_page($1,'create',null,'About','about') as value",
      [site],
    ))!;
  });
  afterEach(async () => db.close());

  it("publishes both routes, isolates edits, rejects stale review and replays the original write", async () => {
    await save(1, "Public text");
    const token = await review();
    const request = crypto.randomUUID();
    const live = await change("publish", token, request);
    await session();
    expect(await read()).toMatchObject({
      content: { document: { seo: { description: "Public text" } } },
    });
    expect(await read("about")).toMatchObject({ path: "about" });
    await session(owner);
    const stale = await review();
    await save(2, "Private revision");
    await expect(change("publish", stale)).rejects.toMatchObject({ code: "40001" });
    expect(await change("publish", token, request)).toEqual(live);
    await session(other);
    await expect(change("withdraw", stale)).rejects.toMatchObject({ code: "P0002" });
    await session();
    expect(JSON.stringify(await read())).not.toContain("Private revision");
    await session(owner);
    await change("withdraw", await review());
    await session();
    expect(await read()).toBeNull();
    expect(await read("about")).toBeNull();
    await session(owner);
    await change("restore", await review(), undefined, live?.releaseId ?? undefined);
    await session();
    expect(await read()).toMatchObject({
      content: { document: { seo: { description: "Public text" } } },
    });
  });

  it("keeps images private before approval and invalidates canonical aliases, assets and sitemap on withdrawal", async () => {
    const asset = await query<string>(
      "select public.pageforge_upload_asset($1,'Photo',$2) as value",
      [site, png],
    );
    await save(1, "Hero", asset);
    await expect(change("publish", await review())).rejects.toMatchObject({ code: "22023" });
    const publicAsset = () =>
      query<string | null>("select public.pageforge_read_public_asset('demo-site',$1) as value", [
        asset,
      ]);
    await session();
    expect(await publicAsset()).toBeNull();
    await session(owner);
    await query("select public.pageforge_set_asset_approval($1,$2,true) as value", [site, asset]);
    await change("publish", await review());
    await session();
    expect((await publicAsset())?.replace(/\s/g, "")).toBe(png);
    await session(owner);
    await query("select public.manage_site_page($1,'rename',$2,'Team','team') as value", [
      site,
      about,
    ]);
    await change("publish", await review());
    await session();
    expect(await read("about")).toMatchObject({ path: "team" });
    expect(await query("select public.pageforge_public_paths() as value")).toEqual([
      { handle: "demo-site", path: "" },
      { handle: "demo-site", path: "team" },
    ]);
    await session(owner);
    await change("withdraw", await review());
    await session();
    expect(await publicAsset()).toBeNull();
    expect(await read("about")).toBeNull();
    expect(await query("select public.pageforge_public_paths() as value")).toEqual([]);
  });
  it("applies template pages atomically and rejects a partial write or account beyond pilot capacity", async () => {
    const first = crypto.randomUUID();
    const duplicate = crypto.randomUUID();
    const settings = {
      homePageId: first,
      navigation: [first],
      schemaVersion: 1,
      theme: "dark",
      title: "Starter",
    };
    const page = {
      document: { layout: "flow", placements: [], schemaVersion: 1, title: "Home" },
      id: first,
      sections: [],
      slug: "home",
    };
    const apply = (handle: string, pages: unknown[]) =>
      query<string>(
        "select public.pageforge_apply_template('studio-starter@1',$1,$2,$3::jsonb) as value",
        [handle, settings, JSON.stringify(pages)],
      );
    await expect(apply("partial", [page, { ...page, id: duplicate }])).rejects.toMatchObject({
      code: "23505",
    });
    expect(
      await query("select count(*)::int as value from public.sites where handle='partial'"),
    ).toBe(0);
    expect(await apply("starter", [page])).toBeTruthy();
    await query(
      "insert into public.sites(handle,settings) values ('third',$1) returning id as value",
      [{ ...settings, homePageId: null, navigation: [] }],
    );
    await expect(apply("over-capacity", [{ ...page, id: duplicate }])).rejects.toMatchObject({
      code: "22023",
    });
    expect(
      await query("select count(*)::int as value from public.sites where handle='over-capacity'"),
    ).toBe(0);
  });
});
