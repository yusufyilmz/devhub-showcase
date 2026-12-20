import { readdir, readFile } from "node:fs/promises";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { PGlite } from "@electric-sql/pglite";

import { PageDocument } from "@internal/pageforge/preview";
import {
  acceptSectionProposal,
  applySectionCommands,
  copySection,
  createHistory,
  createSectionCatalog,
  createSectionPreset,
  readSection,
  recordChange,
  redo,
  reviewSectionProposal,
  type SectionCommand,
  type SectionHost,
  type SectionPreset,
  sectionCapabilities,
  sectionReferences,
  serializeSection,
  undo,
} from "@internal/pageforge/sections";
import {
  type PageForgeSectionDraft,
  pageForgeBuilderRecordSchema,
  pageForgeBuilderSnapshotSchema,
  pageForgeCollectionProjectionSchema,
  pageForgePageReaderSchema,
  pageForgeReviewSchema,
  pageForgeSettingsSchema,
} from "@internal/types/page";

const owner = "10000000-0000-4000-8000-000000000001";
const other = "10000000-0000-4000-8000-000000000002";
const site = "10000000-0000-4000-8000-000000000003";
const page = "10000000-0000-4000-8000-000000000004";
const id = (n: number) => `20000000-0000-4000-8000-${String(n).padStart(12, "0")}`;
const leaf = {
  binding: { collection: "journal", entry: "summer", field: "title", kind: "post" },
  body: "Fallback",
  id: id(2),
  kind: "text",
};
const group = { children: [leaf], id: id(3), kind: "group", layout: "grid" };
const section = {
  document: { content: [group], kind: "composition", schemaVersion: 2 },
  id: id(1),
};
const placement = {
  id: id(4),
  presentation: { surface: "plain", variant: "composition", width: "contained" },
  sectionId: section.id,
  visible: false,
};
const row = { id: id(5), slots: [{ id: id(6), placements: [placement] }] };
const draft = {
  kind: "page",
  page: { document: { groups: [row], schemaVersion: 2, title: "New" }, sections: [section] },
  schemaVersion: 1,
};

async function seed(db: PGlite) {
  await db.exec(`
    create schema auth; create schema private; create role anon; create role authenticated; create role service_role;
    grant usage on schema auth to authenticated;
    create table auth.users(id uuid primary key);
    create table public.portfolio_profiles(id text primary key, owner_id uuid, username text unique);
    create table private.portfolio_username_aliases(username text primary key, profile_id text);
    create table public.billing_entitlements(account_id uuid primary key, plan text, status text, period_start timestamptz, period_end timestamptz);
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
    $$;
 `);
  const folder = new URL("../migrations/", import.meta.url);
  const files = (await readdir(folder))
    .filter(
      (f) =>
        f.includes("_pageforge_") ||
        /_(reserved_handles|handle_claims|handle_path_integrity).sql$/.test(f),
    )
    .sort();
  for (const file of files) await db.exec(await readFile(new URL(file, folder), "utf8"));
  await db.exec(`
   insert into auth.users values ('${owner}'), ('${other}');
   insert into public.sites (id,owner_id,settings) values ('${site}','${owner}','{"schemaVersion":1,"title":"Test","theme":"light","homePageId":null,"navigation":[]}');
   insert into public.site_pages (id,site_id,owner_id,slug,document) values ('${page}','${site}','${owner}','about','{"schemaVersion":1,"layout":"flow","placements":[],"title":"Old"}');
   insert into private.pageforge_collections(site_id,owner_id,slug,kind,title,page_ids)
     values ('${site}','${owner}','journal','post','Journal','{${page}}');
   insert into private.pageforge_entries(site_id,collection,slug,document) values ('${site}','journal','summer','{}');
   set role authenticated; set request.jwt.claim.sub='${owner}';
 `);
}

describe("Private builder storage", () => {
  it("only lets the owner apply the reviewed page revision", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      const apply = (operation: string, revision: number) =>
        db.query("select public.reviewed_site_page_change($1,$2,$3,$4,'Work','about') as changed", [
          site,
          page,
          operation,
          revision,
        ]);
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      await expect(apply("archive", 1)).rejects.toMatchObject({ code: "P0002" });
      await db.exec(`set request.jwt.claim.sub='${owner}'`);
      await expect(apply("create", 1)).rejects.toMatchObject({ code: "22023" });
      expect((await apply("rename", 1)).rows).toEqual([{ changed: page }]);
      await expect(apply("archive", 1)).rejects.toMatchObject({ code: "40001" });
      expect((await apply("archive", 2)).rows).toEqual([{ changed: page }]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("uses the requested slug as the destination of a reviewed design rename", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      await db.query("select public.pageforge_save_builder_record($1,$2,0,1,$3)", [
        site,
        page,
        draft,
      ]);
      await db.query(
        "select public.reviewed_builder_page_change($1,$2,'rename',1,1,'Team','team')",
        [site, page],
      );
      const result = await db.query(
        `select slug, revision, public.pageforge_read_builder_record(site_id,id,'page') as saved
         from public.site_pages where id=$1`,
        [page],
      );
      expect(result.rows).toMatchObject([
        {
          revision: 2,
          saved: {
            basePageRevision: 2,
            record: { page: { document: { title: "Team" } } },
            revision: 2,
          },
          slug: "team",
        },
      ]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("keeps the active design and its base aligned for reviewed rename and archive", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      await db.query("select public.pageforge_save_builder_record($1,$2,0,1,$3)", [
        site,
        page,
        draft,
      ]);
      const change = (operation: string, base: number, revision: number) =>
        db.query("select public.reviewed_builder_page_change($1,$2,$3,$4,$5,'Updated','about')", [
          site,
          page,
          operation,
          base,
          revision,
        ]);
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      await expect(change("rename", 1, 1)).rejects.toMatchObject({ code: "P0002" });
      await db.exec(`set request.jwt.claim.sub='${owner}'`);
      await expect(change("archive", 1, 2)).rejects.toMatchObject({ code: "40001" });
      await change("rename", 1, 1);
      expect(
        (
          await db.query("select public.pageforge_read_builder_record($1,$2,'page') as saved", [
            site,
            page,
          ])
        ).rows,
      ).toMatchObject([
        {
          saved: {
            basePageRevision: 2,
            record: { page: { document: { groups: [row], title: "Updated" } } },
            revision: 2,
          },
        },
      ]);
      await expect(change("archive", 1, 2)).rejects.toMatchObject({ code: "40001" });
      await db.query("select public.reviewed_builder_page_change($1,$2,'archive',2,2)", [
        site,
        page,
      ]);
      expect(
        (await db.query("select id from public.site_pages where archived_at is not null")).rows,
      ).toEqual([{ id: page }]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("protects a plain destination linked by a hidden saved design on every archive path", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      const target = id(80);
      await db.exec(`reset role;
        insert into public.site_pages(id,site_id,owner_id,slug,document)
          select '${target}',site_id,owner_id,'contact',document from public.site_pages where id='${page}';
        set role authenticated;`);
      const action = {
        destination: { pageId: target, type: "page" },
        id: id(82),
        kind: "button",
        label: "Contact",
      };
      const document = { ...section.document, footer: { actions: [action] } };
      const linked = { ...draft, page: { ...draft.page, sections: [{ ...section, document }] } };
      const save = (revision: number, record: unknown) =>
        db.query("select public.pageforge_save_builder_record($1,$2,$3,1,$4)", [
          site,
          page,
          revision,
          pageForgeBuilderRecordSchema.parse(record),
        ]);
      await save(0, linked);
      const archive = () =>
        db.query("select public.manage_site_page($1,'archive',$2)", [site, target]);
      await expect(archive()).rejects.toMatchObject({ code: "22023" });
      await expect(
        db.query("select public.reviewed_site_page_change($1,$2,'archive',1)", [site, target]),
      ).rejects.toMatchObject({ code: "22023" });
      await save(1, draft);
      await archive();
      expect(
        (await db.query("select id from public.site_pages where archived_at is null")).rows,
      ).toEqual([{ id: page }]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("restores shared private images and entry bindings as one owner-scoped allocation", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      const target = id(88);
      const photo = id(77);
      const png =
        "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII=";
      const design = {
        ...draft.page,
        document: { ...draft.page.document, groups: [{ ...row, backgroundAssetId: photo }] },
      };
      const entry = {
        body: "Notes",
        slug: "summer",
        status: "draft",
        summary: "Trip",
        tags: [],
        title: "Summer",
      };
      const collection = {
        entries: [entry],
        kind: "post",
        pageIds: [target],
        slug: "journal",
        title: "Journal",
      };
      const image = { alt: "Trip", assetId: photo };
      const template = {
        builderTheme: { mode: "dark" },
        pages: [
          {
            design,
            document: { layout: "flow", placements: [], schemaVersion: 1, title: "New" },
            id: target,
            sections: [],
            slug: "home",
          },
          {
            document: {
              layout: "flow",
              placements: [
                {
                  ...placement,
                  id: id(71),
                  presentation: { ...placement.presentation, variant: "stacked" },
                  region: "hero",
                  sectionId: id(72),
                },
              ],
              schemaVersion: 1,
              title: "Trip",
            },
            id: id(70),
            sections: [
              { document: { heading: "Trip", image, kind: "hero", schemaVersion: 1 }, id: id(72) },
            ],
            slug: "trip",
          },
        ],
        resources: { assets: [{ id: photo, label: "Beach", png }], collections: [collection] },
        settings: {
          homePageId: target,
          navigation: [target],
          schemaVersion: 1,
          theme: "light",
          title: "Copy",
        },
      };
      const apply = (digest = "one") =>
        db.query<{ result: string }>(
          "select public.pageforge_allocate($1,'import-bundle',$2,$3) as result",
          [id(89), { handle: "new-studio", selection: { digest } }, template],
        );
      await db.exec("set request.jwt.claim.sub=''");
      await expect(apply()).rejects.toMatchObject({ code: "42501" });
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      collection.entries.push(
        ...Array.from({ length: 30 }, (_, index) => ({ ...entry, slug: `extra-${index}` })),
      );
      await expect(apply()).rejects.toMatchObject({ code: "PFG01" });
      collection.entries.splice(1);
      entry.slug = "missing";
      await expect(apply()).rejects.toMatchObject({ code: "22023" });
      expect(
        (await db.query("select id from public.sites where handle='new-studio'")).rows,
      ).toEqual([]);
      entry.slug = "summer";
      image.assetId = id(90);
      await expect(apply()).rejects.toMatchObject({ code: "22023" });
      image.assetId = photo;
      const created = (await apply()).rows[0]!.result;
      expect((await apply()).rows[0]!.result).toBe(created);
      await expect(apply("changed")).rejects.toMatchObject({ code: "23505" });
      const read = () =>
        db.query<{ assets: { id: string }[]; collections: unknown; saved: unknown }>(
          "select public.pageforge_list_assets($1) assets, public.pageforge_collection_drafts($1) collections, public.pageforge_read_builder_record($1,$2,'page') saved",
          [created, target],
        );
      const copy = (await read()).rows[0]!;
      expect(copy.assets).toMatchObject([{ label: "Beach", status: "pending" }]);
      const assetId = copy.assets[0]!.id;
      expect(assetId).not.toBe(photo);
      expect(copy.collections).toMatchObject([collection]);
      expect(copy.saved).toMatchObject({
        basePageRevision: 2,
        record: {
          page: { document: { groups: [{ backgroundAssetId: assetId }] }, sections: [section] },
        },
      });
      expect(
        (
          await db.query(
            "select document#>>'{image,assetId}' as asset from public.site_sections where id=$1",
            [id(72)],
          )
        ).rows,
      ).toEqual([{ asset: assetId }]);
      await db.exec(`set request.jwt.claim.sub='${owner}'`);
      expect((await read()).rows[0]).toMatchObject({ assets: [], collections: [], saved: null });
    } finally {
      await db.close();
    }
  }, 30000);
  it("imports site and page designs atomically with the new page revision and replays once", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      const newPage = id(88);
      const template = {
        builderTheme: { mode: "dark" },
        pages: [
          {
            design: draft.page,
            document: { layout: "flow", placements: [], schemaVersion: 1, title: "New" },
            id: newPage,
            sections: [],
            slug: "home",
          },
        ],
        settings: {
          homePageId: newPage,
          navigation: [newPage],
          schemaVersion: 1,
          theme: "light",
          title: "Copy",
        },
      };
      const apply = () =>
        db.query<{ result: string }>(
          "select public.pageforge_allocate($1,'import-design',$2,$3) as result",
          [id(89), { handle: "new-studio", selection: { digest: "one" } }, template],
        );
      // The collection binding belongs to the source site, so the first allocation rolls back.
      await expect(apply()).rejects.toMatchObject({ code: "22023" });
      expect(
        (await db.query("select id from public.sites where handle='new-studio'")).rows,
      ).toEqual([]);
      const clean = JSON.parse(
        JSON.stringify(draft.page, (key, value) => (key === "binding" ? undefined : value)),
      );
      template.pages[0]!.design = clean;
      const created = (await apply()).rows[0]!.result;
      expect((await apply()).rows[0]!.result).toBe(created);
      expect(
        (
          await db.query(
            "select public.pageforge_read_builder_record($1,$2,'page') as saved, public.pageforge_read_builder_record($1,$1,'site') as appearance",
            [created, newPage],
          )
        ).rows,
      ).toMatchObject([
        {
          appearance: { record: { theme: { mode: "dark" } } },
          saved: { basePageRevision: 2, record: { page: clean }, revision: 1 },
        },
      ]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("rolls back companion writes when a builder record wins the race", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      await db.query("select public.pageforge_save_builder_record($1,$2,0,1,$3)", [
        site,
        page,
        draft,
      ]);
      await expect(
        db.query("select public.save_site_page($1,$2,1,$3,$4,$5,'[]')", [
          site,
          page,
          id(42),
          { operations: [], source: "companion" },
          { layout: "flow", placements: [], schemaVersion: 1, title: "Changed" },
        ]),
      ).rejects.toMatchObject({ code: "40001" });
      for (const op of ["rename", "archive"]) {
        await expect(
          db.query("select public.reviewed_site_page_change($1,$2,$3,1,'Work','about')", [
            site,
            page,
            op,
          ]),
        ).rejects.toMatchObject({ code: "40001" });
      }
      expect(
        (await db.query("select revision,document->>'title' as title from public.site_pages")).rows,
      ).toEqual([{ revision: 1, title: "Old" }]);
      expect((await db.query("select revision from public.site_page_revisions")).rows).toEqual([]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("isolates owners, protects the original page and rejects stale or invalid writes", async () => {
    const db = new PGlite();
    try {
      await seed(db);
      const save = (revision: number, record: unknown = draft, base = 1) =>
        db.query("select public.pageforge_save_builder_record($1,$2,$3,$4,$5) as revision", [
          site,
          page,
          revision,
          base,
          JSON.stringify(record),
        ]);
      const read = async () =>
        (
          await db.query<{ saved: unknown }>(
            "select public.pageforge_read_builder_record($1,$2,'page') as saved",
            [site, page],
          )
        ).rows[0]?.saved;
      for (const record of [
        { kind: "site", schemaVersion: 1, theme: { brand: "copper" } },
        { ...draft, kind: "page-template", name: "Journal" },
        { kind: "section-template", name: "Featured", schemaVersion: 1, section },
        { kind: "group-template", name: "Posts", schemaVersion: 1, section },
      ]) {
        const payload = pageForgeBuilderRecordSchema.parse(record);
        const result = await db.query(
          "select public.pageforge_save_builder_record($1,$2,0,null,$3) as revision",
          [site, record.kind === "site" ? site : id(10), JSON.stringify(payload)],
        );
        expect(result.rows).toEqual([{ revision: 1 }]);
      }
      expect((await save(0, pageForgeBuilderRecordSchema.parse(draft))).rows).toEqual([
        { revision: 1 },
      ]);
      expect(await read()).toMatchObject({ basePageRevision: 1, record: draft, revision: 1 });
      await expect(save(0)).rejects.toMatchObject({ code: "40001" });
      await expect(save(1, { ...draft, schemaVersion: 3 })).rejects.toMatchObject({
        code: "22023",
      });
      await expect(save(1, draft, 2)).rejects.toMatchObject({ code: "40001" });
      const second = { ...section, id: id(17) };
      const placements = [placement, { ...placement, id: id(18), sectionId: second.id }];
      const groups = [{ ...row, slots: [{ id: id(6), placements }] }];
      await expect(
        save(1, {
          ...draft,
          page: { document: { ...draft.page.document, groups }, sections: [section, second] },
        }),
      ).rejects.toMatchObject({ code: "22023" });
      for (const changes of [
        { schemaVersion: 3 },
        { content: [leaf, leaf] },
        { content: [{ ...leaf, inquiry: { recipient: "a..b@example.test" } }] },
        {
          content: [
            {
              ...leaf,
              countdown: { completion: "Starts", target: "2027-02-30T12:00:00Z", timeZone: "UTC" },
            },
          ],
        },
        {
          content: [
            {
              ...leaf,
              countdown: {
                completion: "Starts",
                target: "2027-02-10T12:00:00Z",
                timeZone: "Mars/Olympus",
              },
            },
          ],
        },
        { content: [{ ...leaf, countdown: { target: "2027-02-10T12:00:00Z", timeZone: "UTC" } }] },
        { content: [{ ...leaf, current: true }] },
        { content: [{ ...group, collection: "basket" }] },
        { content: [{ ...group, collection: "filtered-index" }] },
        { background: { motionMedia: { kind: "gif", url: "https://example.test/clip.gif" } } },
        { background: { motionMedia: { kind: "unsafe" } } },
        { content: [{ ...leaf, format: "markdown" }] },
        {
          content: [
            {
              card: { presentation: { kind: "hover", width: "unknown" } },
              id: id(8),
              kind: "card",
            },
          ],
        },
        {
          content: [
            { card: { presentation: { kind: "project", width: "wide" } }, id: id(8), kind: "card" },
          ],
        },
        { content: [{ ...leaf, inquiry: { recipient: "bad@example.test?bcc=other" } }] },
        { content: [{ ...leaf, inquiry: { accountId: id(1) } }] },
        { content: [{ ...leaf, format: "html" }] },
        { content: [{ ...group, layout: "unknown" }] },
        { content: [{ ...group, collection: "metrics" }] },
        { content: [{ ...group, smallScreens: "unknown" }] },
        { content: [{ card: { presentation: { kind: "unsafe" } }, id: id(8), kind: "card" }] },
        { background: { customGradient: { type: "linear", width: 120 } } },
        { footer: { linksLayout: "unknown" } },
        {
          footer: {
            links: [{ destination: { nodeId: id(77), type: "node" }, id: id(8), label: "Missing" }],
          },
        },
        { cover: { alt: "Unapproved", assetId: id(9), enabled: false } },
        { content: [{ ...group, children: [{ ...group, children: [group] }] }] },
        { content: [{ ...leaf, kind: "composition" }] },
        { content: [{ ...leaf, binding: { ...leaf.binding, entry: "unknown" } }] },
        { content: [{ collectionId: id(12), id: id(11), kind: "widget" }] },
      ]) {
        const changed = { ...section, document: { ...section.document, ...changes } };
        await expect(
          save(1, { ...draft, page: { ...draft.page, sections: [changed] } }),
        ).rejects.toMatchObject({ code: "22023" });
      }
      await expect(
        save(1, { ...draft, page: { ...draft.page, sections: [] } }),
      ).rejects.toMatchObject({ code: "22023" });
      for (const invalidRow of [
        { ...row, leftPercent: 70 },
        { ...row, pinSlotId: id(7) },
        { ...row, id: placement.id },
        {
          ...row,
          slots: [
            {
              id: id(6),
              placements: [
                { ...placement, presentation: { ...placement.presentation, variant: "prose" } },
              ],
            },
          ],
        },
      ]) {
        const document = { ...draft.page.document, groups: [invalidRow] };
        await expect(
          save(1, { ...draft, page: { ...draft.page, document } }),
        ).rejects.toMatchObject({ code: "22023" });
      }
      await expect(
        db.query("select * from private.pageforge_builder_records"),
      ).rejects.toMatchObject({ code: "42501" });
      await db.exec(
        "reset role; update private.pageforge_rollout set writes_enabled=false; set role authenticated",
      );
      await expect(save(1)).rejects.toMatchObject({ code: "PFG02" });
      await db.exec(
        "reset role; update private.pageforge_rollout set writes_enabled=true; set role authenticated",
      );
      expect((await save(1)).rows).toEqual([{ revision: 2 }]);
      expect(
        (await db.query("select revision,document->>'title' as title from public.site_pages")).rows,
      ).toEqual([{ revision: 1, title: "Old" }]);
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      expect(await read()).toBeNull();
      await expect(save(2)).rejects.toMatchObject({ code: "P0002" });
      await db.exec("set role anon");
      await expect(read()).rejects.toMatchObject({ code: "42501" });
      await expect(save(2)).rejects.toMatchObject({ code: "42501" });
      await db.exec("reset role");
      expect((await db.query("select * from private.pageforge_releases")).rows).toEqual([]);
      await db.exec(
        `reset role; update public.site_pages set archived_at=now(); set role authenticated; set request.jwt.claim.sub='${owner}'`,
      );
      expect(await read()).toBeNull();
      await expect(save(2)).rejects.toMatchObject({ code: "P0002" });
    } finally {
      await db.close();
    }
  }, 30000);
});

async function releaseActions(db: PGlite) {
  await seed(db);
  await db.exec(
    `reset role; update public.sites set handle='olive-example',settings=jsonb_set(settings,'{homePageId}',to_jsonb('${page}'::text)); set role authenticated`,
  );
  const reviewDraft = async () => {
    const result = await db.query<{ review: unknown }>(
      "select public.pageforge_release_review($1) review",
      [site],
    );
    return pageForgeReviewSchema.parse(result.rows[0]?.review);
  };
  const review = async () => (await reviewDraft()).token;
  const change = async (token: string | undefined, restore?: string) =>
    (
      await db.query<{ release: string }>(
        "select public.pageforge_change_release($1,$2,$3,gen_random_uuid(),$4)->>'releaseId' as release",
        [site, restore ? "restore" : "publish", token, restore ?? null],
      )
    ).rows[0]?.release;
  const save = (revision: number, record: unknown) =>
    db.query("select public.pageforge_save_builder_record($1,$2,$3,1,$4)", [
      site,
      page,
      revision,
      JSON.stringify(record),
    ]);
  const guest = async () => {
    await db.exec("set role anon; set request.jwt.claim.sub=''");
    const result = await db.query<{
      snapshot: {
        assets: string[];
        collections: unknown;
        content: unknown;
        settings: unknown;
      } | null;
    }>("select public.pageforge_read_release('olive-example','') snapshot");
    await db.exec(`set role authenticated; set request.jwt.claim.sub='${owner}'`);
    const snapshot = result.rows[0]?.snapshot;
    return snapshot && { ...snapshot, assets: snapshot.assets.toSorted() };
  };
  const readDraft = async () => {
    const saved = await db.query<{ snapshot: unknown }>(
      "select public.pageforge_read_builder_record($1,$2,'page') snapshot",
      [site, page],
    );
    return pageForgeBuilderSnapshotSchema.nullable().parse(saved.rows[0]?.snapshot);
  };
  return { change, guest, readDraft, review, reviewDraft, save };
}

function presetEdits({ document }: PageForgeSectionDraft): SectionCommand[] {
  const [first, second] = document.content;
  if (first?.kind === "text" && second?.kind === "group" && second.children[1]?.kind === "service")
    return [
      { id: second.id, settings: { layout: "stack" }, type: "layout" },
      {
        changes: { item: { title: "Office catering" }, kind: "service" },
        id: second.children[1].id,
        type: "update",
      },
    ];
  if (first?.kind === "gallery" && first.images[0])
    return [
      { changes: { kind: "gallery", layout: "cards" }, id: first.id, type: "update" },
      {
        id: first.images[0].id,
        item: { ...first.images[0], caption: "Garden supper" },
        type: "replace-item",
      },
    ];
  if (first?.kind === "faq" && first.items[0])
    return [
      { changes: { kind: "faq", layout: "tabs" }, id: first.id, type: "update" },
      {
        id: first.items[0].id,
        item: { ...first.items[0], answer: "Yes, for up to twelve guests." },
        type: "replace-item",
      },
    ];
  if (first?.kind === "group" && first.layout === "split" && first.children[0]?.kind === "text")
    return [
      {
        changes: { body: "Meet our bakers.", kind: "text" },
        id: first.children[0].id,
        type: "update",
      },
    ];
  throw new Error(`Unexpected preset: ${document.name}`);
}

function presetFixtures() {
  const images = [
    { alt: "Dining table", assetId: id(51) },
    { alt: "Terrace", assetId: id(52) },
  ];
  const presets = [
    { kind: "services" },
    { images, kind: "gallery" },
    { kind: "faq" },
    { images, kind: "mixed" },
  ] satisfies SectionPreset[];
  let next = 100;
  const allocate = () => id(next++);
  return presets.map((preset) => {
    const source = createSectionPreset(preset, allocate);
    const item = { ...placement, id: allocate(), sectionId: source.id, visible: true };
    const commands = presetEdits(source);
    const manual = applySectionCommands(source, commands);
    const host: SectionHost = {
      assets: images.map((image) => image.assetId),
      collections: [],
      commands: ["update", "replace-item", "layout"],
      pages: [page],
      target: {
        ownerId: owner,
        pageId: page,
        placementId: item.id,
        revision: 1,
        sectionId: source.id,
        selection: "section",
        siteId: site,
      },
    };
    const proposal = reviewSectionProposal(host, source, {
      commands,
      registryVersion: sectionCapabilities.version,
      requestId: allocate(),
      schemaVersion: sectionCapabilities.schemaVersion,
      target: host.target,
    });
    const accepted = acceptSectionProposal(host, source, proposal);
    return { accepted, item, manual, source };
  });
}

function editCatalogCopy(source: PageForgeSectionDraft, title: string) {
  const copy = copySection(source, () => crypto.randomUUID());
  const commands: SectionCommand[] = [
    { fields: { header: { enabled: true, title } }, type: "set" },
  ];
  const first = copy.document.content[0];
  if (first?.kind === "group" && first.children[1])
    commands.push({ id: first.children[1].id, index: 0, parentId: first.id, type: "move" });
  else if (first && (first.kind === "links" || first.kind === "faq") && first.items[1])
    commands.push({ id: first.items[1].id, index: 0, type: "move-item" });
  else if (first?.kind === "gallery" && first.images[1])
    commands.push({ id: first.images[1].id, index: 0, type: "move-item" });
  else if (copy.document.content[1])
    commands.push({ id: copy.document.content[1].id, index: 0, parentId: null, type: "move" });
  const edited = applySectionCommands(copy, commands);
  return readSection(serializeSection(edited));
}

function renderPresets(
  snapshot: { assets: string[]; collections?: unknown; content: unknown; settings: unknown },
  ownerPreview = false,
) {
  return renderToStaticMarkup(
    createElement(PageDocument, {
      assets: snapshot.assets,
      assetUrl: (key) => `/images/${key}`,
      collections: pageForgeCollectionProjectionSchema
        .array()
        .optional()
        .parse(snapshot.collections),
      content: pageForgePageReaderSchema.parse(snapshot.content),
      hrefForPage: () => "/olive-example",
      navigationLabels: { [page]: "Home" },
      ownerPreview,
      pageId: page,
      settings: pageForgeSettingsSchema.parse(snapshot.settings),
    }),
  );
}

function mixedDesign(title: string, terrace: string) {
  const service = {
    id: id(11),
    item: { body: "A table for six", title: "Private dining" },
    kind: "service",
    media: { alt: "Dining table", assetId: id(51) },
  };
  const gallery = {
    id: id(12),
    images: [{ alt: "Terrace", assetId: terrace, caption: "Outside", id: id(13) }],
    kind: "gallery",
    layout: "featured",
    visibility: { phone: false },
  };
  const faq = {
    id: id(14),
    items: [
      {
        answer: "Use the garden gate.",
        id: id(15),
        media: { alt: "Garden gate", assetId: id(53) },
        question: "Where is the entrance?",
      },
    ],
    kind: "faq",
    layout: "accordion",
  };
  const hidden = {
    enabled: false,
    id: id(16),
    kind: "media",
    media: { alt: "Unpublished photo", assetId: id(54) },
  };
  const action = {
    destination: { nodeId: faq.id, type: "node" },
    id: id(17),
    kind: "button",
    label: "Read FAQ",
  };
  const document = {
    ...section.document,
    content: [{ ...group, children: [service, gallery, faq] }],
    footer: { actions: [action], supportingText: "Book a table" },
    header: { showActions: false, title },
    theme: { brand: "copper", mode: "dark" },
  };
  const authored = {
    ...document,
    content: [{ ...group, children: [service, hidden, gallery, faq] }],
    cover: { alt: "Private cover", assetId: id(54), enabled: false },
    header: { ...document.header, actions: [{ ...action, id: id(18), label: "Private action" }] },
  };
  const visible = { ...row, slots: [{ id: id(6), placements: [{ ...placement, visible: true }] }] };
  const design = {
    document: { ...draft.page.document, groups: [visible] },
    sections: [{ ...section, document: authored }],
  };
  return {
    record: pageForgeBuilderRecordSchema.parse({ ...draft, page: design }),
    visible: { ...design, sections: [{ ...section, document }] },
  };
}

describe("Reviewed grouped releases", () => {
  it("keeps hero sizing, spacing and the single heading identical from saved preview to release", async () => {
    const db = new PGlite();
    try {
      const { save, readDraft, reviewDraft, change, guest } = await releaseActions(db);
      const hero = {
        ...section,
        document: {
          ...section.document,
          content: [{ body: "April to September", id: id(2), kind: "text" }],
          header: { title: "Dining in the garden" },
          theme: { mode: "dark" },
        },
      };
      const visible = {
        ...placement,
        presentation: { ...placement.presentation, padding: "roomy", width: "reading" },
        visible: true,
      };
      const banner = {
        ...row,
        gap: "tight",
        minHeight: "half",
        slots: [{ id: id(6), placements: [visible] }],
        surface: "gradient",
        width: "bleed",
      };
      const document = {
        ...draft.page.document,
        groups: [banner],
        header: "compact",
        heading: "hero",
        theme: { spacing: "spacious" },
      };
      const record = pageForgeBuilderRecordSchema.parse({
        ...draft,
        page: { document, sections: [hero] },
      });
      await save(0, record);
      const saved = await readDraft();
      if (saved?.record.kind !== "page") throw new Error("Missing saved hero");
      expect(saved.record).toEqual(record);
      expect(await guest()).toBeNull();
      const review = await reviewDraft();
      const preview = renderPresets(
        { assets: [], content: saved.record.page, settings: review.settings },
        true,
      );
      await change(review.token);
      const released = await guest();
      if (!released) throw new Error("Missing published hero");
      expect(released.content).toMatchObject({ document });
      expect(renderPresets(released)).toEqual(preview);
      expect(preview.match(/<h1\b/g)).toHaveLength(1);
      expect(preview.match(/<h1\b[^>]*>(.*?)<\/h1>/s)?.[1]).toContain("Dining in the garden");
      await save(1, {
        ...draft,
        page: { document: { ...document, heading: "page" }, sections: [hero] },
      });
      expect((await guest())?.content).toEqual(released.content);
    } finally {
      await db.close();
    }
  }, 30000);

  it("keeps historical links to empty nested groups without granting new links to hidden content", async () => {
    const db = new PGlite();
    try {
      const { save, review, change, guest } = await releaseActions(db);
      const visible = {
        ...row,
        slots: [{ id: id(6), placements: [{ ...placement, visible: true }] }],
      };
      const empty = { ...group, children: [], id: id(33) };
      const design = {
        document: { ...draft.page.document, groups: [visible] },
        sections: [
          {
            ...section,
            document: {
              ...section.document,
              content: [
                { ...group, children: [empty] },
                { body: "Visit the orchard", id: id(35), kind: "text" },
              ],
              footer: {
                links: [
                  { destination: { nodeId: empty.id, type: "node" }, id: id(34), label: "Details" },
                ],
              },
            },
          },
        ],
      };
      await save(0, pageForgeBuilderRecordSchema.parse({ ...draft, page: design }));
      // Today's publisher prunes an empty destination and must still reject the link.
      await expect(change(await review())).rejects.toMatchObject({ code: "22023" });
      await save(1, { ...draft, page: { document: design.document, sections: [section] } });
      const release = await change(await review());
      // Reconstruct a snapshot published before the empty-group check.
      await db.exec("reset role");
      await db.query("update private.pageforge_release_pages set content=$1 where release_id=$2", [
        JSON.stringify(design),
        release,
      ]);
      const snapshot = await guest();
      if (!snapshot) throw new Error("Missing historical release");
      const html = renderPresets(snapshot);
      expect(html).toContain("Visit the orchard");
      expect(html).toContain(`href="#node-${empty.id}"`);
      expect(html).toContain(`id="node-${empty.id}"`);
      expect(snapshot.assets).toEqual([]);
    } finally {
      await db.close();
    }
  }, 30000);
  it("redacts hidden card slots and their images from new and historical anonymous reads", async () => {
    const db = new PGlite();
    try {
      const { review, change, save, guest, readDraft } = await releaseActions(db);
      await db.exec(`reset role;
        insert into private.pageforge_assets (id,site_id,owner_id,label,rendition,approved_at)
        select key::uuid,'${site}','${owner}','Test image',decode('89504e470d0a1a0a'||repeat('00',40),'hex'),now()
        from unnest(array['${id(51)}','${id(52)}']) key;
        set role authenticated`);
      const action = {
        destination: { type: "external", url: "https://example.com/hidden-action" },
        id: id(15),
        kind: "button",
        label: "Hidden action",
      };
      const children = [
        {
          actions: [action],
          binding: leaf.binding,
          body: "Hidden offer",
          card: { presentation: { kind: "project" }, showBody: false },
          description: "Public details",
          id: id(11),
          kind: "card",
          media: { alt: "Hidden photo", assetId: id(51) },
          title: "Special offer",
        },
        {
          actions: [{ ...action, id: id(16) }],
          card: { showBody: false, showDescription: false },
          details: ["Hidden service details"],
          id: id(12),
          item: {
            body: "Hidden service",
            meta: "Hidden price",
            title: "Lunch",
            url: "https://example.com/hidden-url",
          },
          kind: "service",
          media: { alt: "Hidden service photo", assetId: id(51) },
        },
        {
          body: "Public body",
          card: {
            presentation: { kind: "content", layout: "overlay", overlay: "heavy" },
            showDescription: false,
          },
          description: "Hidden note",
          id: id(13),
          kind: "card",
          media: { alt: "Public photo", assetId: id(52) },
          title: "Menu",
        },
      ];
      const visible = {
        ...row,
        slots: [{ id: id(6), placements: [{ ...placement, visible: true }] }],
      };
      const design = {
        document: { ...draft.page.document, groups: [visible] },
        sections: [
          {
            ...section,
            document: {
              ...section.document,
              background: {
                customGradient: { opacity: 0.5, type: "radial", width: 75 },
                enabled: false,
                motionMedia: { assetId: id(51), kind: "gif" },
              },
              content: [{ ...group, children }],
            },
          },
        ],
      };
      const record = pageForgeBuilderRecordSchema.parse({ ...draft, page: design });
      await save(0, record);
      const release = await change(await review());
      const checkPublic = async () => {
        const snapshot = await guest();
        if (!snapshot) throw new Error("Missing public release");
        expect(JSON.stringify(snapshot)).not.toMatch(/hidden|binding/i);
        expect(JSON.stringify(snapshot)).not.toContain("motionMedia");
        expect(snapshot.assets).toEqual([id(52)]);
        expect(renderPresets(snapshot)).toContain('data-slot="card-content-scrim"');
        expect(renderPresets(snapshot)).not.toContain('data-layer="custom-gradient"');
        expect(renderPresets(snapshot)).toMatch(
          /Special offer.*Public details.*Lunch.*Public body/s,
        );
        await db.exec("set role anon; set request.jwt.claim.sub=''");
        const assets = await db.query<{ hidden: string | null; visible: string }>(
          "select public.pageforge_read_public_asset('olive-example',$1) hidden, public.pageforge_read_public_asset('olive-example',$2) visible",
          [id(51), id(52)],
        );
        expect(assets.rows[0]).toEqual({ hidden: null, visible: expect.any(String) });
        await db.exec(`set role authenticated; set request.jwt.claim.sub='${owner}'`);
        expect((await readDraft())?.record).toEqual(record);
      };
      await checkPublic();
      // Re-create the shape persisted by the old publisher, including its legacy image grant.
      await db.exec("reset role");
      await db.query("update private.pageforge_release_pages set content=$1 where release_id=$2", [
        JSON.stringify(design),
        release,
      ]);
      await db.query(
        "insert into private.pageforge_release_assets(release_id,asset_id) values ($1,$2)",
        [release, id(51)],
      );
      await checkPublic();
      // The old image must also stay private on pages with no card.showBody flag.
      const posterOnly = structuredClone(design);
      const hidden = posterOnly.sections[0]?.document.content[0]?.children;
      if (!hidden) throw new Error("Missing test group");
      hidden.splice(0, 2);
      await db.exec("reset role");
      await db.query("update private.pageforge_release_pages set content=$1 where release_id=$2", [
        JSON.stringify(posterOnly),
        release,
      ]);
      const snapshot = await guest();
      expect(snapshot?.assets).toEqual([id(52)]);
      expect(JSON.stringify(snapshot)).not.toContain("motionMedia");
      const oldPoster = await db.query(
        "select public.pageforge_read_public_asset('olive-example',$1) as image",
        [id(51)],
      );
      expect(oldPoster.rows).toEqual([{ image: null }]);
    } finally {
      await db.close();
    }
  }, 30000);

  it("uses only approved release entries for a card title and summary", async () => {
    const db = new PGlite();
    try {
      const { review, change, save, guest, readDraft } = await releaseActions(db);
      const slug = "withdrawn-secret-weekend";
      const record = (entry: string, kind = "post") => {
        const card = {
          ...leaf,
          binding: { ...leaf.binding, entry: slug, field: "summary" },
          kind: "card",
          title: "Seasonal special",
          titleSource: { binding: { ...leaf.binding, entry, kind } },
        };
        const visible = {
          ...row,
          slots: [{ id: id(6), placements: [{ ...placement, visible: true }] }],
        };
        return pageForgeBuilderRecordSchema.parse({
          ...draft,
          page: {
            document: { ...draft.page.document, groups: [visible] },
            sections: [
              {
                ...section,
                document: {
                  ...section.document,
                  content: [
                    card,
                    {
                      ...group,
                      children: [{ ...leaf, binding: card.binding, body: " ", id: id(11) }],
                    },
                  ],
                },
              },
            ],
          },
        });
      };
      const write = (revision: number, status: string, title: string, summary: string) =>
        db.query("select public.pageforge_write_collection($1,'journal',$2,$3,$4)", [
          site,
          slug,
          revision,
          JSON.stringify({ body: "Detail only", status, summary, tags: [], title }),
        ]);
      const released = async () => {
        const snapshot = await guest();
        if (!snapshot) throw new Error("Missing public release");
        expect(JSON.stringify(snapshot)).not.toMatch(/Detail only|Unpublished/);
        return renderPresets(snapshot);
      };
      await write(0, "published", "June lunch", "Meet in the garden");
      await expect(save(0, record("unknown"))).rejects.toMatchObject({ code: "22023" });
      await expect(save(0, record(slug, "product"))).rejects.toMatchObject({ code: "22023" });
      await save(0, record(slug));
      const original = await change(await review());
      expect(JSON.stringify((await guest())?.content).split(slug)).toHaveLength(4);
      const first = await released();
      expect(first).toMatch(/June lunch.*Meet in the garden/s);
      expect(first).not.toMatch(/Seasonal special|Fallback/);
      await write(1, "withdrawn", "Unpublished lunch", "Unpublished description");
      expect(await released()).toEqual(first);
      await change(await review());
      const next = await released();
      expect(next).toMatch(/Seasonal special.*Fallback/s);
      expect(next).toContain("Content unavailable.");
      expect(next).not.toMatch(/June lunch|Meet in the garden/);
      expect(JSON.stringify(await guest())).not.toContain(slug);
      expect(JSON.stringify((await guest())?.content)).not.toMatch(/binding|titleSource/);
      expect((await readDraft())?.record).toEqual(record(slug));
      await change(await review(), original);
      expect(await released()).toEqual(first);
      // Re-publishing the entry without reconnecting this page must not restore its references.
      await write(2, "published", "Late lunch", "Another meeting");
      await db.query("select public.pageforge_write_collection($1,'journal','',1,$2)", [
        site,
        JSON.stringify({ kind: "post", pageIds: [], title: "Journal" }),
      ]);
      expect(await released()).toEqual(first);
      await change(await review());
      expect(JSON.stringify(await guest())).not.toContain(slug);
      expect(await released()).toEqual(next);
    } finally {
      await db.close();
    }
  }, 30000);

  it("persists and publishes every edited catalog entry with the same preview and reading order", async () => {
    const db = new PGlite();
    try {
      const { reviewDraft, change, save, guest, readDraft } = await releaseActions(db);
      const images = [51, 52].map((n) => ({
        bytes: 48,
        id: id(n),
        label: `Journal ${n}`,
        status: "approved" as const,
      }));
      await db.exec(`reset role;
        insert into private.pageforge_assets (id,site_id,owner_id,label,rendition,approved_at)
        select key::uuid,'${site}','${owner}','Test image',decode('89504e470d0a1a0a'||repeat('00',40),'hex'),now()
        from unnest(array['${id(51)}','${id(52)}']) key;
        set role authenticated`);
      const entries = createSectionCatalog(images);
      expect(entries.length).toBeGreaterThanOrEqual(189);
      expect(entries.map(({ kind }) => kind)).toEqual(
        expect.arrayContaining(["Public role cards", "Public role index"]),
      );
      let revision = 0;
      // Use bounded pages so expanded templates stay within the real document limits.
      for (let offset = 0; offset < entries.length; offset += 12) {
        const batch = entries.slice(offset, offset + 12);
        const sections = batch.map(({ draft: source, kind }, i) => {
          if (!source) throw new Error(`Missing template for ${kind}`);
          const title = `Journal example ${offset + i + 1}.`;
          const edited = editCatalogCopy(source, title);
          expect(sectionReferences(edited).id).not.toContain(source.id);
          expect(source.document.header?.title).not.toBe(title);
          return edited;
        });
        const placements = sections.map((entry, i) => ({
          ...placement,
          id: id(100 + i),
          sectionId: entry.id,
          visible: true,
        }));
        const groups = [{ ...row, slots: [{ id: id(6), placements }] }];
        const document = { ...draft.page.document, groups, theme: { font: "serif" } };
        const record = pageForgeBuilderRecordSchema.parse({
          ...draft,
          page: { document, sections },
        });
        const label = batch.map((entry) => entry.kind).join(", ");
        await save(revision, record);
        revision += 1;
        const saved = await readDraft();
        expect(saved, label).toEqual({ basePageRevision: 1, record, revision });
        if (saved?.record.kind !== "page") throw new Error("Missing catalog page");
        const reviewed = await reviewDraft();
        expect(reviewed.unapprovedImages, label).toBe(0);
        const assets = [...new Set(sections.flatMap((s) => sectionReferences(s).assetId))].sort();
        const preview = renderPresets(
          { assets, content: saved.record.page, settings: reviewed.settings },
          true,
        );
        await change(reviewed.token);
        const released = await guest();
        if (!released) throw new Error(`Missing release for ${label}`);
        expect(released.assets, label).toEqual(assets);
        const html = renderPresets(released);
        expect(html === preview, label).toBe(true);
        const headings = [...html.matchAll(/<h[123]\b[^>]*>([\s\S]*?)<\/h[123]>/g)]
          .map(([, body = ""]) => body.replace(/<[^>]*>/g, ""))
          .filter((text) => text.startsWith("Journal example "));
        expect(headings, label).toEqual(sections.map((s) => s.document.header?.title));
      }
    } finally {
      await db.close();
    }
  }, 60000);

  it("publishes the same edited Event options, Gallery, FAQ and mixed presets the owner reviewed", async () => {
    const db = new PGlite();
    try {
      const { reviewDraft, change, save, guest, readDraft } = await releaseActions(db);
      await db.exec(`reset role;
        update public.sites set settings=jsonb_set(settings,'{appearance}','{"brand":"copper"}');
        insert into private.pageforge_assets (id,site_id,owner_id,label,rendition,approved_at)
        select key::uuid,'${site}','${owner}','Test image',decode('89504e470d0a1a0a'||repeat('00',40),'hex'),now()
        from unnest(array['${id(51)}','${id(52)}']) key;
        set role authenticated`);
      const fixtures = presetFixtures();
      const placements = fixtures.map(({ item }) => item);
      const sections = fixtures.map(({ accepted, manual, source }) => {
        expect(accepted).toEqual(manual);
        expect(sectionReferences(accepted)).toEqual(sectionReferences(source));
        expect(accepted.document.theme).toBeUndefined();
        expect(accepted.document.footer).toEqual(source.document.footer);
        const reverted = undo(recordChange(createHistory(source), accepted));
        expect(reverted.present).toEqual(source);
        const exported = serializeSection(redo(reverted).present);
        const imported = readSection(exported);
        expect(imported).toEqual(manual);
        expect(serializeSection(imported)).toBe(exported);
        return imported;
      });
      const groups = [{ ...row, slots: [{ id: id(6), placements }] }];
      const document = { ...draft.page.document, groups, theme: { font: "serif" } };
      const record = pageForgeBuilderRecordSchema.parse({ ...draft, page: { document, sections } });
      await save(0, record);
      await db.exec(`set request.jwt.claim.sub='${other}'`);
      expect(await readDraft()).toBeNull();
      await expect(save(1, record)).rejects.toMatchObject({ code: "P0002" });
      await db.exec(`set request.jwt.claim.sub='${owner}'`);
      const saved = await readDraft();
      expect(saved).toEqual({ basePageRevision: 1, record, revision: 1 });
      if (saved?.record.kind !== "page") throw new Error("Missing saved page");
      const reviewed = await reviewDraft();
      expect(reviewed.unapprovedImages).toBe(0);
      const assets = [id(51), id(52)];
      const preview = renderPresets(
        { assets, content: saved.record.page, settings: reviewed.settings },
        true,
      );
      expect(await guest()).toBeNull();
      await change(reviewed.token);
      const published = await guest();
      if (!published) throw new Error("Missing published page");
      expect(published.assets).toEqual(assets);
      expect(published.content).toEqual(saved.record.page);
      const html = renderPresets(published);
      expect(html).toBe(preview);
      expect(html).toMatch(/data-brand="copper"[^>]*data-font="serif"/);
      expect(html).toContain("Office catering");
      expect(html).toMatch(/Plan your event.*See the menu/s);
      expect(html).toContain('data-renderer="cards"');
      expect(html).toContain("Garden supper");
      expect(html).toContain('data-renderer="tabs"');
      expect(html).toContain("Yes, for up to twelve guests.");
      expect(html).toMatch(
        /In the kitchen.*Meet our bakers.*Dining table.*Terrace.*Enquire.*Come and visit us/s,
      );
    } finally {
      await db.close();
    }
  }, 30000);

  it("keeps a mixed section private until publish and restores its visible blocks and assets", async () => {
    const db = new PGlite();
    try {
      const { review, change, save, guest, readDraft } = await releaseActions(db);
      await db.exec(`reset role;
        insert into private.pageforge_assets (id,site_id,owner_id,label,rendition,approved_at)
        select key::uuid,'${site}','${owner}','Test image',decode('89504e470d0a1a0a'||repeat('00',40),'hex'),
          case when key in ('${id(51)}','${id(53)}','${id(55)}') then now() end
        from unnest(array['${id(51)}','${id(52)}','${id(53)}','${id(54)}','${id(55)}']) key;
        set role authenticated`);
      const first = mixedDesign("Plan your visit", id(52));
      await save(0, first.record);
      expect(await readDraft()).toEqual({
        basePageRevision: 1,
        record: first.record,
        revision: 1,
      });
      // The gallery is visible on desktop, so it requires approval despite being hidden on phones.
      await expect(change(await review())).rejects.toMatchObject({ code: "22023" });
      expect(await guest()).toBeNull();
      await db.exec(
        `reset role; update private.pageforge_assets set approved_at=now() where id='${id(52)}'; set role authenticated`,
      );
      const original = await change(await review());
      expect(original).toBeTruthy();
      const published = await guest();
      expect(pageForgePageReaderSchema.parse(published?.content)).toEqual(first.visible);
      expect(published?.assets).toEqual([id(51), id(52), id(53)]);
      const edited = mixedDesign("Visit in winter", id(55));
      await save(1, edited.record);
      expect(await guest()).toEqual(published);
      await change(await review());
      expect(await guest()).toMatchObject({
        assets: [id(51), id(53), id(55)],
        content: edited.visible,
      });
      await change(await review(), original);
      expect(await guest()).toEqual(published);
      expect(await readDraft()).toEqual({
        basePageRevision: 1,
        record: edited.record,
        revision: 2,
      });
    } finally {
      await db.close();
    }
  }, 30000);

  it("publishes only the reviewed visible tree and restores an earlier snapshot", async () => {
    const db = new PGlite();
    try {
      const { change, review } = await releaseActions(db);
      const read = async () =>
        (
          await db.query<{ content: unknown }>(
            "select public.pageforge_read_release('olive-example','')->'content' content",
          )
        ).rows[0]?.content;
      async function save(rev: number, title: string, linkHidden?: "leaf" | "group") {
        const next = structuredClone(draft);
        next.page.document.title = title;
        const p = next.page.document.groups[0]?.slots[0]?.placements[0];
        if (!p) throw new Error("Missing fixture");
        p.visible = true;
        const payload = {
          ...next,
          page: {
            ...next.page,
            sections: [
              {
                ...section,
                document: {
                  ...section.document,
                  content: [
                    linkHidden === "group"
                      ? { ...group, children: [{ ...leaf, enabled: false }] }
                      : group,
                    { body: "Private note", enabled: false, id: id(42), kind: "text" },
                  ],
                  footer: linkHidden
                    ? {
                        actions: [
                          {
                            destination: {
                              nodeId: linkHidden === "group" ? group.id : id(42),
                              type: "node",
                            },
                            id: id(43),
                            kind: "button",
                            label: "Read note",
                          },
                        ],
                        enabled: true,
                      }
                    : undefined,
                },
              },
            ],
          },
        };
        await db.query("select public.pageforge_save_builder_record($1,$2,$3,1,$4)", [
          site,
          page,
          rev,
          JSON.stringify(pageForgeBuilderRecordSchema.parse(payload)),
        ]);
      }
      const old = await review();
      await db.exec(`reset role;
        insert into private.pageforge_assets (id,site_id,owner_id,label,rendition)
        select key::uuid,'${site}','${owner}','Test image',decode('89504e470d0a1a0a'||repeat('00',40),'hex')
        from unnest(array['${id(51)}','${id(52)}']) key;
        set role authenticated`);
      await save(0, "First");
      await expect(change(old)).rejects.toMatchObject({ code: "40001" });
      const beforeTheme = await review();
      await db.exec(
        `update public.sites set settings=settings || '{"appearance":{"font":"serif","brand":"copper"}}'::jsonb where id='${site}'`,
      );
      await expect(change(beforeTheme)).rejects.toMatchObject({ code: "40001" });
      const first = await change(await review());
      expect(first).toBeTruthy();
      const releasedBrand = async () =>
        (
          await db.query<{ brand: string }>(
            "select public.pageforge_read_release('olive-example','')#>>'{settings,appearance,brand}' brand",
          )
        ).rows[0]?.brand;
      expect(await releasedBrand()).toBe("copper");
      await db.exec(`update public.sites set settings=settings - 'appearance' where id='${site}'`);
      expect(await releasedBrand()).toBe("copper");
      const published = await read();
      expect(published).toMatchObject({ document: { schemaVersion: 2, title: "First" } });
      expect(JSON.stringify(published)).not.toContain("Private note");
      expect(JSON.stringify(published)).toContain("Fallback");
      await save(1, "Second");
      expect(await read()).toEqual(published);
      await change(await review());
      expect(await read()).toMatchObject({ document: { title: "Second" } });
      await change(await review(), first);
      expect(await read()).toEqual(published);
      const withMedia = structuredClone(draft);
      const placement = withMedia.page.document.groups[0]?.slots[0]?.placements[0];
      if (!placement) throw new Error("Missing placement");
      placement.visible = true;
      const image = (n: number, enabled: boolean) => ({
        enabled,
        id: id(n + 10),
        kind: "media",
        media: { alt: "Kitchen", assetId: id(n) },
      });
      const mediaSection = {
        ...section,
        document: {
          ...section.document,
          content: [{ ...group, children: [image(51, true), image(52, false)] }],
        },
      };
      const payload = pageForgeBuilderRecordSchema.parse({
        ...withMedia,
        page: { ...withMedia.page, sections: [mediaSection] },
      });
      await db.query("select public.pageforge_save_builder_record($1,$2,2,1,$3)", [
        site,
        page,
        JSON.stringify(payload),
      ]);
      await expect(change(await review())).rejects.toMatchObject({ code: "22023" });
      expect(await read()).toEqual(published);
      await db.exec(
        `reset role; update private.pageforge_assets set approved_at=now() where id='${id(51)}'; set role authenticated`,
      );
      await change(await review());
      const publicResult = await db.query<{ snapshot: unknown }>(
        "select public.pageforge_read_release('olive-example','') snapshot",
      );
      expect(publicResult.rows[0]?.snapshot).toMatchObject({ assets: [id(51)] });
      expect(JSON.stringify(publicResult.rows)).not.toContain(id(52));
      const before = await read();
      await save(3, "Hidden link", "leaf");
      await expect(change(await review())).rejects.toMatchObject({ code: "22023" });
      expect(await read()).toEqual(before);
      await save(4, "Empty group link", "group");
      await expect(change(await review())).rejects.toMatchObject({ code: "22023" });
      expect(await read()).toEqual(before);
      await save(5, "Valid");
      await db.exec(
        "reset role;update public.site_pages set revision=revision+1;set role authenticated",
      );
      await expect(change(await review())).rejects.toMatchObject({ code: "40001" });
    } finally {
      await db.close();
    }
  }, 30000);
});
