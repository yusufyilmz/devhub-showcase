import { readFileSync } from "node:fs";

import { afterEach, beforeEach, describe, expect, it } from "vitest";

import type { PGlite } from "@electric-sql/pglite";

import { createPgliteFromTemplate } from "@shared/test/support/pglite-template";

import {
  instantiatePageForgeTemplate,
  pageForgeStarters,
  pageForgeTemplateKey,
} from "../../services/pageforge/templates";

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
    db = await createPgliteFromTemplate("pageforge-release", seedDatabase);
    await session(owner);
  });
  async function seedDatabase(template: PGlite) {
    db = template;
    await db.exec(`
      create schema auth; create schema private; create role anon; create role authenticated; create role service_role bypassrls;
      grant usage on schema auth to authenticated;
      create table auth.users(id uuid primary key);
      create table public.portfolio_profiles(id text primary key, owner_id uuid, username text unique);
      create table private.portfolio_username_aliases(username text primary key, profile_id text);
      create table public.billing_entitlements(account_id uuid primary key, plan text, status text, period_start timestamptz, period_end timestamptz, chat_limit integer default 0, editor_limit integer default 0);
      grant all on public.billing_entitlements to service_role;
      create function auth.uid() returns uuid language sql stable as $$
        select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
      $$;
    `);
    await db.query("insert into auth.users values ($1),($2)", [owner, other]);
    await db.exec(
      readFileSync("supabase/migrations/20261031084955_stripe_subscriptions.sql", "utf8"),
    );
    for (const migration of [
      "090000_pageforge_drafts",
      "090100_pageforge_atomic_save",
      "090200_pageforge_page_management",
      "090300_pageforge_media",
      "090400_pageforge_releases",
      "090500_pageforge_templates",
      "20261203090000_pageforge_menu",
      "20261203090100_pageforge_pilot_layouts",
      "20261203090200_pageforge_capacity",
      "20261203090300_pageforge_rollout",
      "20261203090400_pageforge_collections",
      "20261203090500_pageforge_domains",
      "20261204090000_reserved_handles",
      "20261204093000_handle_claims",
      "20261204100000_pageforge_draft_handles",
      "20261204100100_pageforge_published_routes",
      "20261204100200_handle_path_integrity",
    ]) {
      await db.exec(
        readFileSync(
          `supabase/migrations/${migration.startsWith("2026") ? migration : `20261202${migration}`}.sql`,
          "utf8",
        ),
      );
    }
    await db.query(
      "insert into public.billing_entitlements values ($1, 'pro', 'active', now() - interval '1 day', now() + interval '1 day')",
      [owner],
    );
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
  }
  afterEach(async () => db.close());

  it("allocates a handleless site and its first page once per submission", async () => {
    const request = crypto.randomUUID();
    const input = {
      settings: {
        homePageId: null,
        language: "en",
        navigation: [],
        schemaVersion: 1,
        theme: "system",
        title: "First site",
      },
      slug: "first-page",
      title: "First page",
    };
    const allocate = () =>
      query<string>("select public.pageforge_allocate($1,'first-page',$2) as value", [
        request,
        input,
      ]);
    const page = await allocate();
    expect(await allocate()).toBe(page);
    const draft = await query<{ handle: string | null; home: string }>(
      `select jsonb_build_object('handle', site.handle, 'home', site.settings->>'homePageId') as value
       from public.sites site join public.site_pages page on page.site_id = site.id
       where page.id = $1`,
      [page],
    );
    expect(draft).toEqual({ handle: null, home: page });
    await session(other);
    expect(await query("select id as value from public.site_pages where id=$1", [page])).toBe(
      undefined,
    );
  });

  it("publishes linked translations from a release and retains the old handle on rename", async () => {
    await save(1, "Public text");
    const translated = await query<string>(
      "select public.manage_site_page($1,'create',null,'Hakkında','hakkinda') as value",
      [site],
    );
    await db.query("update public.sites set settings = settings || $2::jsonb where id=$1", [
      site,
      { translations: [{ locale: "tr", pageId: translated, sourcePageId: about }] },
    ]);
    const token = await review();
    await session();
    expect(await read("tr/about")).toBeNull();
    await session(owner);
    await change("publish", token);
    await db.query("update public.sites set handle='renamed-site' where id=$1", [site]);
    await db.query("update public.sites set settings=settings-'translations' where id=$1", [site]);
    await session();
    expect(await read("tr/about")).toMatchObject({
      alternates: { en: "about", tr: "tr/about" },
      handle: "renamed-site",
      id: translated,
      locale: "tr",
      path: "tr/about",
    });
    expect(await read("hakkinda")).toMatchObject({ path: "tr/about" });
    expect(await read("tr/missing")).toBeNull();
    await session(other);
    await expect(
      db.query("update public.sites set handle='foreign-claim' where id=$1 returning id", [site]),
    ).resolves.toMatchObject({ rows: [] });
  });

  it("allocates a distinct slug for a second independently submitted page title", async () => {
    const request = crypto.randomUUID();
    const input = { site, slug: "about", title: "About" };
    const allocate = () =>
      query<string>("select public.pageforge_allocate($1,'titled-page',$2) as value", [
        request,
        input,
      ]);
    const page = await allocate();
    expect(await allocate()).toBe(page);
    expect(await query("select slug as value from public.site_pages where id=$1", [page])).toBe(
      `about-${request.slice(0, 8)}`,
    );
    expect(await query("select slug as value from public.site_pages where id=$1", [about])).toBe(
      "about",
    );
  });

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

  it("projects a reviewed entry to two bound pages and removes it on the next release", async () => {
    const collection = { kind: "post", pageIds: [home, about], title: "Journal" };
    const write = (entry: string, revision: number, input: object) =>
      query("select public.pageforge_write_collection($1,'journal',$2,$3,$4) as value", [
        site,
        entry,
        revision,
        input,
      ]);
    const publicRead = (entry: string | null, page: string | null = null, tag = "") =>
      query("select public.pageforge_read_collection('demo-site','journal',$1,$2,$3,1) as value", [
        entry,
        page,
        tag,
      ]);
    const post = {
      body: "The whole article",
      byline: "Alex",
      status: "published",
      summary: "A short teaser",
      tags: ["engineering"],
      title: "First post",
    };
    await save(1, "Home");
    await query("select public.pageforge_write_collection($1,'journal',null,0,$2) as value", [
      site,
      collection,
    ]);
    const staleReview = await review();
    await write("first-post", 0, post);
    await write("draft-post", 0, { ...post, status: "draft", title: "Private post" });
    await expect(write("first-post", 0, post)).rejects.toMatchObject({ code: "40001" });
    await expect(change("publish", staleReview)).rejects.toMatchObject({ code: "40001" });
    await change("publish", await review());
    await session();
    for (const page of [home, about]) {
      expect(await publicRead(null, page)).toMatchObject({
        entries: [{ slug: "first-post", title: "First post" }],
      });
    }
    expect(await publicRead(null, home, "design")).toMatchObject({ entries: [] });
    expect(await publicRead(null, crypto.randomUUID())).toBeNull();
    expect(await publicRead("first-post")).toMatchObject({
      entries: [{ body: "The whole article", byline: "Alex" }],
    });
    expect(await publicRead("draft-post")).toBeNull();
    await session(other);
    await expect(write("first-post", 1, post)).rejects.toMatchObject({ code: "P0002" });
    await session(owner);
    await write("first-post", 1, { ...post, status: "withdrawn" });
    await session();
    expect(await publicRead("first-post")).toBeTruthy();
    await session(owner);
    await change("publish", await review());
    await session();
    expect(await publicRead("first-post")).toBeNull();
    expect(await publicRead(null, home)).toMatchObject({ entries: [] });
  });

  it("rejects cross-site bindings and route collisions in either creation order", async () => {
    const write = (slug: string, pageIds: string[]) =>
      query("select public.pageforge_write_collection($1,$2,null,0,$3) as value", [
        site,
        slug,
        { kind: "property", pageIds, title: "Properties" },
      ]);
    await expect(write("about", [home])).rejects.toMatchObject({ code: "23505" });
    await expect(write("foreign", [crypto.randomUUID()])).rejects.toMatchObject({ code: "22023" });
    await write("properties", [about]);
    await expect(
      query("select public.manage_site_page($1,'create',null,'Properties','properties') as value", [
        site,
      ]),
    ).rejects.toMatchObject({ code: "23505" });
  });

  it("routes only verified custom domains and restores the hosted fallback after detachment", async () => {
    const host = "fixture.example.com";
    const route = () => query("select public.pageforge_domain_route($1,null) as value", [host]);
    const canonical = () =>
      query("select public.pageforge_domain_route(null,'demo-site') as value");
    const claim = async () =>
      query<{ challenge: string }>(
        "select public.pageforge_change_domain($1,'claim',$2) as value",
        [site, host],
      );
    await save(1, "Released homepage");
    await change("publish", await review());
    const pending = await claim();
    await expect(
      query("select public.pageforge_finish_domain($1,$2,$3,true) as value", [
        site,
        host,
        pending?.challenge,
      ]),
    ).rejects.toMatchObject({ code: "42501" });
    await session();
    expect(await route()).toBeNull();
    expect(await canonical()).toBeNull();
    await db.exec("reset role; set role service_role");
    const verify = (token: string) =>
      query("select public.pageforge_finish_domain($1,$2,$3,true) as value", [site, host, token]);
    expect(await verify("mismatched-challenge")).toBe(false);
    expect(await verify(pending!.challenge)).toBe(true);
    await session();
    expect(await route()).toEqual({ active: true, handle: "demo-site", hostname: host });
    expect(await canonical()).toEqual({ active: true, handle: "demo-site", hostname: host });
    await session(other);
    await expect(claim()).rejects.toMatchObject({ code: "P0002" });
    await session(owner);
    await query("select public.pageforge_change_domain($1,'detach',null) as value", [site]);
    await session();
    expect(await route()).toEqual({ active: false, handle: "demo-site", hostname: host });
    expect(await canonical()).toBeNull();
    expect(await read()).toMatchObject({ path: "" });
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
      code: "PFG01",
    });
    expect(
      await query("select count(*)::int as value from public.sites where handle='over-capacity'"),
    ).toBe(0);
  });
  it.each(pageForgeStarters.filter(({ id }) => id !== "studio-starter"))(
    "stores and publishes the $label starter",
    async (starter) => {
      const key = pageForgeTemplateKey(starter);
      const template = instantiatePageForgeTemplate({
        choices: starter.pages.map(({ key }) => key),
        home: "intro",
        key,
        title: starter.label,
      });
      const id = await query<string>(
        "select public.pageforge_apply_template($1,$2,$3,$4::jsonb) as value",
        [key, starter.id, template.settings, JSON.stringify(template.pages)],
      );
      expect(id).toBeTruthy();
      const token = await query<string>(
        "select public.pageforge_release_review($1)->>'token' as value",
        [id],
      );
      await query("select public.pageforge_change_release($1, 'publish', $2, $3) as value", [
        id,
        token,
        crypto.randomUUID(),
      ]);
      await session();
      for (const page of template.pages) {
        const pathname = page.id === template.settings.homePageId ? "" : page.slug;
        const snapshot = await query("select public.pageforge_read_release($1, $2) as value", [
          starter.id,
          pathname,
        ]);
        expect(snapshot).toMatchObject({
          content: { document: page.document, sections: page.sections },
          path: pathname,
        });
      }
    },
  );
  it("reuses allocation IDs and preserves live and draft content after Stripe entitlement downgrade", async () => {
    const allocate = (id: string, slug: string) =>
      query<string>("select public.pageforge_allocate($1,'create',$2) as value", [
        id,
        { site, slug, title: slug },
      ]);
    const id = crypto.randomUUID();
    const created = await allocate(id, "one");
    expect(await allocate(id, "one")).toBe(created);
    await expect(allocate(id, "different")).rejects.toMatchObject({ code: "23505" });
    for (const slug of ["two", "three", "four"]) await allocate(crypto.randomUUID(), slug);
    await save(1, "Original hero");
    await change("publish", await review());

    await db.exec("reset role; set role service_role");
    const lease = crypto.randomUUID();
    expect(await query("select public.claim_billing($1,$2) as value", [owner, lease])).toBe(true);
    const event = (status: string, eventId: string) =>
      query<boolean>("select public.commit_billing($1,$2,$3,$4) as value", [
        owner,
        lease,
        { chat: 0, editor: 0, end: "2100-01-01", start: "2020-01-01", status },
        eventId,
      ]);
    expect(await event("past_due", "evt_fixture_downgrade")).toBe(true);
    expect(await event("active", "evt_fixture_downgrade")).toBe(true);
    await session(owner);
    expect(await query("select public.pageforge_usage($1) as value", [site])).toMatchObject({
      pages: { limit: 5, used: 6 },
      plan: "free",
    });
    await expect(allocate(crypto.randomUUID(), "blocked")).rejects.toMatchObject({ code: "PFG01" });
    expect(await save(2, "Still editable")).toEqual({ revision: 3 });
    await session();
    expect(JSON.stringify(await read())).toContain("Original hero");
    expect(JSON.stringify(await read())).not.toContain("Still editable");
    await db.exec("reset role; set role service_role");
    expect(await event("active", "evt_fixture_upgrade")).toBe(true);
    expect(await event("active", "evt_fixture_upgrade")).toBe(true);
    expect(
      await query("select conversions::int as value from private.pageforge_daily_conversions"),
    ).toBe(1);
    await session(owner);
    expect(await query("select public.pageforge_usage($1) as value", [site])).toMatchObject({
      pages: { limit: 50, used: 6 },
      plan: "pro",
    });
  });
  it("keeps public content up during a write pause and records moderated withdrawal without content", async () => {
    await save(1, "Fixture draft");
    const published = await change("publish", await review());
    await db.exec("reset role");
    await db.exec(
      "update private.pageforge_rollout set writes_enabled=false,publishing_enabled=false",
    );
    await session(owner);
    await expect(save(2, "Paused")).rejects.toMatchObject({ code: "PFG02" });
    await expect(change("publish", await review())).rejects.toMatchObject({ code: "PFG02" });
    await session();
    expect(await read()).toBeTruthy();
    expect(
      await query("select public.pageforge_report_release('demo-site','broken') as value"),
    ).toBe(true);
    expect(
      await query("select public.pageforge_report_release('demo-site','broken') as value"),
    ).toBe(true);
    await db.exec("reset role; set role service_role");
    expect(await query("select count(*)::int as value from private.pageforge_reports")).toBe(1);
    expect(
      await query("select public.pageforge_operator_withdraw($1,$2) as value", [
        site,
        published?.releaseId,
      ]),
    ).toBe(true);
    expect(
      await query("select jsonb_agg(action order by id) as value from private.pageforge_events"),
    ).toEqual(["draft", "publish", "withdraw"]);
    await session();
    expect(await read()).toBeNull();
  });
});
