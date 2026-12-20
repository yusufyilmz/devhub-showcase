import { readFile } from "node:fs/promises";

import { PGlite } from "@electric-sql/pglite";

const migrations = [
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
  "20261205100000_pageforge_list_gallery_sections",
  "20261214090000_pageforge_builder_records",
  "20261214100000_pageforge_grouped_releases",
  "20261214110000_pageforge_site_appearance",
  "20261216090000_pageforge_reviewed_site_page_change",
  "20261216100000_pageforge_prune_empty_release_groups",
  "20261216110000_pageforge_guard_companion_edits",
  "20261217090000_pageforge_active_designs",
  "20261217110000_pageforge_resource_import",
  "20261217120000_pageforge_release_privacy",
  "20261218090000_pageforge_section_contract",
  "20261219122702_pageforge_section_layouts",
  "20261219124917_pageforge_historical_group_targets",
  "20261220185500_pageforge_copy_design",
  "20261220190000_pageforge_initial_design",
  "20261220192000_pageforge_preset_list",
  "20261220210000_pageforge_page_audience",
  "20261220220000_pageforge_motion",
];
let database;

async function initialize() {
  const db = new PGlite();
  await db.exec(`
    create schema auth; create schema private; create role anon; create role authenticated; create role service_role;
    grant usage on schema auth to authenticated;
    create table auth.users(id uuid primary key);
    create table public.portfolio_profiles(id text primary key, owner_id uuid, username text unique);
    create table private.portfolio_username_aliases(username text primary key, profile_id text);
    -- These names predate PageForge. The migration must protect both the current name and the alias.
    insert into auth.users(id) values ('aba00000-0000-4000-8000-000000000001');
    insert into public.portfolio_profiles(id, owner_id, username)
      values ('fixture-portfolio', 'aba00000-0000-4000-8000-000000000001', 'fixture-portfolio');
    insert into private.portfolio_username_aliases(username, profile_id)
      values ('fixture-old-portfolio', 'fixture-portfolio');
    create table public.billing_entitlements(account_id uuid primary key, plan text, status text, period_start timestamptz, period_end timestamptz);
    create function auth.uid() returns uuid language sql stable as $$
      select nullif(current_setting('request.jwt.claim.sub', true), '')::uuid
    $$;
  `);
  for (const migration of migrations) {
    const file = new URL(
      `../../../supabase/migrations/${migration.startsWith("2026") ? migration : `20261202${migration}`}.sql`,
      import.meta.url,
    );
    await db.exec(await readFile(file, "utf8"));
  }
  return db;
}

const rpcArgs = {
  manage_site_page: [
    "target_site",
    "operation",
    "target_page",
    "page_title",
    "page_slug",
    "replacement_home",
  ],
  pageforge_allocate: ["request_id", "operation", "input", "template_draft"],
  pageforge_apply_template: [
    "template_key",
    "target_handle",
    "site_settings",
    "template_pages",
    "target_site",
  ],
  pageforge_change_domain: ["target_site", "operation", "hostname"],
  pageforge_change_release: [
    "target_site",
    "change_kind",
    "review_token",
    "change_request",
    "restore_release",
  ],
  pageforge_collection_drafts: ["target_site"],
  pageforge_domain_claim: ["target_site"],
  pageforge_domain_route: ["hostname", "target_handle"],
  pageforge_list_assets: ["target_site"],
  pageforge_list_presets: ["target_site"],
  pageforge_manage_definition: [
    "target_site",
    "target_page",
    "target_id",
    "record_kind",
    "expected_revision",
    "payload",
  ],
  pageforge_public_paths: [],
  pageforge_read_builder_record: ["target_site", "target_id", "record_kind"],
  pageforge_read_collection: [
    "target_handle",
    "collection_slug",
    "entry_slug",
    "target_page",
    "filter_tag",
    "page_number",
  ],
  pageforge_read_draft_asset: ["target_site", "target_asset"],
  pageforge_read_draft_motion: ["target_site", "target_asset"],
  pageforge_read_public_asset: ["target_handle", "target_asset"],
  pageforge_read_public_motion: ["target_handle", "target_asset"],
  pageforge_read_release: ["target_handle", "target_path"],
  pageforge_release_review: ["target_site"],
  pageforge_report_release: ["target_handle", "report_reason"],
  pageforge_restore_draft_page: ["target_site", "target_page"],
  pageforge_save_builder_record: [
    "target_site",
    "target_id",
    "expected_revision",
    "base_page_revision",
    "payload",
  ],
  pageforge_set_asset_approval: ["target_site", "target_asset", "approved"],
  pageforge_set_page_audience: ["target_site", "target_page", "page_audience", "review_token"],
  pageforge_upload_asset: ["target_site", "asset_label", "png_base64"],
  pageforge_upload_motion: ["target_site", "asset_label", "png_base64", "mp4_base64", "request_id"],
  pageforge_usage: ["target_site"],
  pageforge_write_collection: [
    "target_site",
    "collection_slug",
    "entry_slug",
    "expected_revision",
    "input",
  ],
  reviewed_builder_page_change: [
    "target_site",
    "target_page",
    "operation",
    "expected_revision",
    "expected_builder_revision",
    "page_title",
    "page_slug",
  ],
  reviewed_site_page_change: [
    "target_site",
    "target_page",
    "operation",
    "expected_revision",
    "page_title",
    "page_slug",
  ],
  save_site_page: [
    "target_site",
    "target_page",
    "expected_revision",
    "edit_request_id",
    "edit_request",
    "next_document",
    "next_sections",
  ],
};

async function body(request) {
  const chunks = [];
  for await (const chunk of request) chunks.push(chunk);
  return JSON.parse(Buffer.concat(chunks).toString() || "{}");
}

function equal(url, column) {
  const value = url.searchParams.get(column);
  return value?.startsWith("eq.") ? value.slice(3) : null;
}

async function queryTable(tx, relation, request, url, input) {
  const id = equal(url, "id");
  const owner = equal(url, "owner_id");
  if (relation === "sites") {
    if (request.method === "POST")
      return (
        await tx.query(
          "insert into public.sites(owner_id,handle,settings) values($1,$2,$3) returning id",
          [input.owner_id, input.handle, input.settings],
        )
      ).rows;
    if (request.method === "PATCH" && "handle" in input)
      return (
        await tx.query(
          "update public.sites set handle=$1 where id=$2 and owner_id=$3 returning id",
          [input.handle, id, owner],
        )
      ).rows;
    if (request.method === "PATCH")
      return (
        await tx.query(
          "update public.sites set settings=$1 where id=$2 and owner_id=$3 and archived_at is null and ($4::jsonb is null or settings=$4::jsonb) returning id",
          [input.settings, id, owner, equal(url, "settings")],
        )
      ).rows;
    return (
      await tx.query(
        "select id,handle,settings,active_release_id from public.sites where archived_at is null and ($1::uuid is null or id=$1) and owner_id=$2 order by handle",
        [id, owner],
      )
    ).rows;
  }
  const site = equal(url, "site_id");
  const ids = url.searchParams.get("id")?.match(/^in\.\((.*)\)$/)?.[1];
  if (relation === "site_pages" && ids) {
    return (
      await tx.query(
        "select id from public.site_pages where site_id=$1 and owner_id=$2 and archived_at is null and id = any($3::uuid[])",
        [site, owner, ids.split(",")],
      )
    ).rows;
  }
  if (relation === "site_page_revisions") {
    return (
      await tx.query(
        "select request, revision from public.site_page_revisions where site_id=$1 and owner_id=$2 and page_id=$3 and request_id=$4",
        [site, owner, equal(url, "page_id"), equal(url, "request_id")],
      )
    ).rows;
  }
  return (
    await tx.query(
      `
    select page.id, page.site_id, page.slug, page.revision, page.document,
      coalesce((select jsonb_agg(jsonb_build_object('id',piece.id,'document',piece.document))
        from public.site_sections piece where piece.page_id=page.id), '[]'::jsonb) site_sections
    from public.site_pages page
    where ($1::uuid is null or page.site_id=$1) and page.owner_id=$2
      and (page.archived_at is not null) = $4 and ($3::uuid is null or page.id=$3)
    order by page.slug
  `,
      [site, owner, id, url.searchParams.get("archived_at") === "not.is.null"],
    )
  ).rows;
}

export async function pageForgeFixture(request, response, url, owner) {
  const relation = url.pathname.split("/").at(-1);
  const rpc = url.pathname.startsWith("/rest/v1/rpc/") && Object.hasOwn(rpcArgs, relation);
  const table = /^\/rest\/v1\/(sites|site_pages|site_page_revisions)$/.test(url.pathname);
  if (!rpc && !table) return false;
  try {
    const input = request.method === "GET" ? {} : await body(request);
    database ??= initialize();
    const db = await database;
    const data = await db.transaction(async (tx) => {
      if (owner)
        await tx.query("insert into auth.users(id) values ($1) on conflict do nothing", [owner]);
      await tx.query("select set_config('request.jwt.claim.sub',$1,true)", [owner ?? ""]);
      await tx.exec(owner ? "set local role authenticated" : "set local role anon");
      if (rpc) {
        const keys = rpcArgs[relation];
        const params = keys.map((key) =>
          key === "next_sections" || key === "template_pages"
            ? JSON.stringify(input[key])
            : (input[key] ?? null),
        );
        const args = keys.map((_, index) => `$${index + 1}`).join(",");
        return (await tx.query(`select public.${relation}(${args}) as value`, params)).rows[0]
          .value;
      }
      const rows = await queryTable(tx, relation, request, url, input);
      return request.headers.accept?.includes("vnd.pgrst.object") ? (rows[0] ?? null) : rows;
    });
    // The last desktop and mobile owners simulate a newer builder deployment.
    // Keep the installed database schema intact, including its write guards.
    if (relation === "pageforge_read_builder_record" && owner?.startsWith("f9000000-")) {
      response.end(
        JSON.stringify({
          basePageRevision: 1,
          record: { kind: "page", schemaVersion: 3, source: "future-only-field" },
          revision: 1,
        }),
      );
      return true;
    }
    response.end(JSON.stringify(data));
  } catch (error) {
    response.writeHead(error.code === "42501" ? 403 : 400).end(
      JSON.stringify({
        code: error.code ?? "FIXTURE",
        message: error.message,
      }),
    );
  }
  return true;
}
