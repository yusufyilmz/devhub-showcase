import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import {
  assertLocalTestDatabase,
  cleanupMarketplaceUsersSql,
  createLocalPostgres,
} from "./local-postgres.mjs";

const { sql, asUser, close } = createLocalPostgres();
const owner = randomUUID();
const stranger = randomUUID();
const reviewer = randomUUID();
const storeA = randomUUID();
const storeB = randomUUID();
const item = randomUUID();
const draft = randomUUID();
const slug = `market-${storeA}`;

beforeAll(async () => {
  assertLocalTestDatabase();
  await sql(`insert into auth.users (id,email,email_confirmed_at,raw_app_meta_data) values
    ('${owner}','${owner}@example.test',now(),'{}'),
    ('${stranger}','${stranger}@example.test',now(),'{}'),
    ('${reviewer}','${reviewer}@example.test',now(),'{"mezatonline_role":"moderator"}');
    insert into public.seller_applications
      (applicant_id,seller_type,display_name,city,status) values
      ('${owner}','individual','Marketplace seller','Istanbul','verified');`);
});

afterAll(async () => {
  await sql(cleanupMarketplaceUsersSql([owner, stranger, reviewer])).catch(() => undefined);
  await close();
});

describe("marketplace store ownership and publication", () => {
  it("keeps two independent stores private until publication", async () => {
    await asUser(
      owner,
      `insert into public.auction_stores
      (id,seller_id,slug,display_name) values
      ('${storeA}','${owner}','${slug}','First store'),
      ('${storeB}','${owner}','market-${storeB}','Second store');`,
    );
    expect(await asUser(stranger, "select count(*) from public.auction_stores;")).toBe("0");
    await expect(
      asUser(
        stranger,
        `update public.auction_stores set display_name = 'Hijacked'
        where id = '${storeA}';`,
      ),
    ).resolves.toBe("");
    expect(
      await sql(`set role anon; select count(*) from public.public_auction_stores
      where id in ('${storeA}', '${storeB}');`),
    ).toBe("0");
    expect(
      await asUser(owner, `select public.set_auction_store_published('${storeA}',true);`),
    ).toBe("t");
    expect(
      await asUser(stranger, `select public.set_auction_store_published('${storeB}',true);`),
    ).toBe("f");
    expect(
      await sql(`set role anon; select slug from public.public_auction_stores
      where id = '${storeA}';`),
    ).toBe(slug);
    expect(
      await sql(`set role anon; select count(*) from public.public_auction_stores
      where id = '${storeB}';`),
    ).toBe("0");
    await asUser(
      owner,
      `update public.auction_stores
      set draft_presentation = '{"layout":"grid","accent":"teal"}' where id = '${storeA}';`,
    );
    expect(
      await sql(`set role anon;
      select published_presentation->>'layout' from public.public_auction_stores
      where id = '${storeA}';`),
    ).toBe("classic");
    expect(
      await asUser(owner, `select public.set_auction_store_published('${storeA}',true);`),
    ).toBe("t");
    expect(
      await sql(`set role anon;
      select published_presentation->>'layout' from public.public_auction_stores
      where id = '${storeA}';`),
    ).toBe("grid");
  });

  it("enforces owner-only listing assignment and approved public visibility", async () => {
    await asUser(
      owner,
      `insert into public.catalog_items
      (id,seller_id,store_id,title,category) values
      ('${item}','${owner}','${storeA}','Approved object','collectibles'),
      ('${draft}','${owner}','${storeA}','Unapproved object','collectibles');`,
    );
    expect(
      await asUser(stranger, `select count(*) from public.catalog_items where id = '${draft}';`),
    ).toBe("0");
    expect(
      await sql(`set role anon; select count(*) from public.catalog_items
      where store_id = '${storeA}';`),
    ).toBe("0");
    expect(
      await asUser(owner, `select public.transition_catalog_item('${item}','pending_review');`),
    ).toBe("t");
    expect(
      await asUser(reviewer, `select public.transition_catalog_item('${item}','approved','',1);`),
    ).toBe("t");
    expect(
      await asUser(owner, `select public.set_auction_store_published('${storeA}',true);`),
    ).toBe("t");
    expect(
      await sql(`set role anon; select title from public.catalog_items
      where store_id = '${storeA}';`),
    ).toBe("Approved object");
    expect(
      await sql(`set role anon; select title from public.catalog_items
      where store_id = '${storeA}' order by created_at desc;`),
    ).toBe("Approved object");
    expect(
      await asUser(
        stranger,
        `update public.catalog_items set store_id = '${storeB}'
      where id = '${draft}' returning id;`,
      ),
    ).toBe("");
    await expect(
      asUser(
        stranger,
        `insert into public.catalog_items (seller_id,store_id,title,category)
       values ('${stranger}','${storeA}','Forged','collectibles');`,
      ),
    ).rejects.toThrow();
    expect(
      await asUser(owner, `select public.set_auction_store_published('${storeA}',false);`),
    ).toBe("t");
    expect(
      await sql(`set role anon; select count(*) from public.catalog_items
      where store_id = '${storeA}';`),
    ).toBe("0");
  });

  it("keeps account preferences private across authenticated accounts", async () => {
    await asUser(
      owner,
      `insert into public.account_preferences
      (user_id, locale, appearance) values ('${owner}','tr','dark');`,
    );
    expect(
      await asUser(
        owner,
        `select locale || ':' || appearance from public.account_preferences
       where user_id = '${owner}';`,
      ),
    ).toBe("tr:dark");
    await asUser(
      owner,
      `insert into public.account_preferences
      (user_id, locale, appearance, palette, profile_visibility)
      values ('${owner}','en','light','teal','public')
      on conflict (user_id) do update
      set user_id = excluded.user_id, locale = excluded.locale,
          appearance = excluded.appearance, palette = excluded.palette,
          profile_visibility = excluded.profile_visibility;`,
    );
    expect(
      await asUser(
        owner,
        `select locale || ':' || appearance from public.account_preferences
      where user_id = '${owner}';`,
      ),
    ).toBe("en:light");
    expect(
      await asUser(
        stranger,
        `select count(*) from public.account_preferences where user_id = '${owner}';`,
      ),
    ).toBe("0");
    expect(
      await asUser(
        stranger,
        `update public.account_preferences set appearance = 'light'
       where user_id = '${owner}' returning user_id;`,
      ),
    ).toBe("");
    await expect(
      asUser(stranger, `insert into public.account_preferences (user_id) values ('${owner}');`),
    ).rejects.toThrow();
    await expect(sql("set role anon; select * from public.account_preferences;")).rejects.toThrow(
      /permission denied/,
    );
  });
});

describe("public member storefronts", () => {
  it("exposes only approved inventory after the owner publishes", async () => {
    const username = `member_${owner.slice(0, 8)}`;
    const approved = randomUUID();
    const privateItem = randomUUID();
    const read = `select coalesce(public.read_public_member_store('${username}'), 'null'::jsonb);`;
    const alias = `alias-${randomUUID()}`;
    const readAlias = `set role anon; select public.resolve_member_store_alias('${alias}');`;
    await sql(`insert into public.auction_stores (seller_id,slug,display_name,state,published_presentation)
      values ('${owner}','${alias}','Legacy store','published','{"layout":"classic","accent":"teal"}');`);
    await asUser(
      owner,
      `update public.profiles set username = '${username}', city = 'Private city',
      show_purchases = true where user_id = '${owner}';`,
    );
    await sql(`insert into public.catalog_items (id,seller_id,title,category,status) values
      ('${approved}','${owner}','Public item','collectibles','approved'),
      ('${privateItem}','${owner}','Private draft','collectibles','draft');`);
    expect(await sql(`set role anon; ${read}`)).toBe("null");
    expect(await sql(readAlias)).toBe("");
    await expect(
      asUser(stranger, "update public.personal_stores set is_public = true;"),
    ).rejects.toThrow(/permission denied/);
    expect(await sql(`set role anon; ${read}`)).toBe("null");
    const presentation =
      '{"accent":"indigo","appearance":"light","avatarUrl":null,"bio":null,"coverUrl":null,"gallery":[],"layout":"classic"}';
    expect(
      await asUser(
        owner,
        `select public.write_member_store('${username}', 'publish', '${presentation}'::jsonb);`,
      ),
    ).toBe("t");
    const store = JSON.parse(await sql(`set role anon; ${read}`));
    expect(await sql(readAlias)).toBe(username);
    expect(store.items).toContainEqual(
      expect.objectContaining({ id: approved, title: "Public item" }),
    );
    expect(store.items).not.toContainEqual(expect.objectContaining({ id: privateItem }));
    expect(store).not.toHaveProperty("city");
    expect(store).not.toHaveProperty("userId");
    expect(store).not.toHaveProperty("showPurchases");
    await expect(
      asUser(stranger, "update public.profiles set username = 'catalog';"),
    ).rejects.toThrow(/reserved/);
  });
});

describe("member storefront editing", () => {
  it("keeps saved drafts private and supports publishing and unpublishing snapshots", async () => {
    const username = `member_${owner.slice(0, 8)}`;
    await asUser(
      owner,
      `update public.profiles set username = '${username}' where user_id = '${owner}';`,
    );
    const draft =
      '{"accent":"teal","appearance":"dark","avatarUrl":null,"bio":"Editable bio","coverUrl":null,"gallery":[],"layout":"grid"}';
    const save = (mode, settings = draft) =>
      `select public.write_member_store('${username}', '${mode}', '${settings}'::jsonb);`;
    const published = () =>
      sql(`set role anon; select public.read_public_member_store('${username}')->>'bio';`);

    expect(await asUser(owner, save("publish"))).toBe("t");
    expect(await asUser(stranger, save("draft"))).toBe("f");
    expect(await asUser(owner, save("draft", draft.replace("Editable bio", "Private edit")))).toBe(
      "t",
    );
    expect(await published()).toBe("Editable bio");
    expect(
      await asUser(
        stranger,
        `select draft_presentation from public.personal_stores where user_id = '${owner}';`,
      ),
    ).toBe("");
    expect(await asUser(owner, save("publish", draft.replace('"grid"', '"bogus"')))).toBe("f");
    expect(await asUser(owner, save("unpublish"))).toBe("t");
    expect(await published()).toBe("");
  });
});

describe("member inventory visibility", () => {
  it("lets members publish ordinary items and archive them without deleting their IDs", async () => {
    const ordinary = randomUUID();
    const restricted = randomUUID();
    await sql(`insert into public.catalog_items (id,seller_id,title,category) values
      ('${ordinary}','${stranger}','Ordinary item','phones'),
      ('${restricted}','${stranger}','Restricted item','cultural-property');`);
    const setVisibility = (id, visibility) =>
      `select public.set_catalog_item_visibility('${id}', '${visibility}');`;
    expect(await asUser(owner, setVisibility(ordinary, "public"))).toBe("f");
    expect(await asUser(stranger, setVisibility(restricted, "public"))).toBe("f");
    expect(await asUser(stranger, setVisibility(ordinary, "public"))).toBe("t");
    expect(await asUser(stranger, setVisibility(ordinary, "archived"))).toBe("t");
    expect(
      await asUser(
        stranger,
        `select inventory_visibility from public.catalog_items where id = '${ordinary}';`,
      ),
    ).toBe("archived");
    expect(
      await asUser(
        stranger,
        `update public.catalog_items set title = 'Changed' where id = '${ordinary}' returning id;`,
      ),
    ).toBe("");
  });
});

describe("member auction submissions", () => {
  it("publishes exactly one authoritative lot after scoped approval", async () => {
    const item = randomUUID();
    const submission = randomUUID();
    const slug = `auction-${submission}`;
    await sql(`insert into public.catalog_items (id,seller_id,title,category)
      values ('${item}','${stranger}','Auction item','collectibles');`);
    const terms = `jsonb_build_object('opening', 10000, 'increment', 1000,
      'starts', to_char((now() at time zone 'Europe/Istanbul') + interval '1 day', 'YYYY-MM-DD"T"HH24:MI'),
      'ends', to_char((now() at time zone 'Europe/Istanbul') + interval '2 days', 'YYYY-MM-DD"T"HH24:MI'))`;
    const save = (send) =>
      `select public.save_auction_submission('${item}','${submission}',${terms},${send});`;
    const decide = (decision, revision) =>
      `select public.decide_auction_submission('${submission}','${decision}',${revision},'Reviewed classification');`;
    const hold = (held) =>
      `select public.set_auction_item_hold('${submission}', 2, ${held}, 'Policy decision');`;
    const read = `set role anon; select public.read_auction('${slug}')->>'state';`;
    try {
      expect(await asUser(owner, save(true))).toBe("f");
      expect(await asUser(stranger, save(false))).toBe("t");
      expect(await asUser(stranger, save(true))).toBe("t");
      expect(await asUser(stranger, save(true))).toBe("t");
      expect(await sql(read)).toBe("");
      await sql(
        `update auth.users set raw_app_meta_data = '{"mezatonline_role":"moderator","mezatonline_pilot":true}' where id = '${stranger}';`,
      );
      expect(await asUser(stranger, decide("approved", 1))).toBe("f");
      await sql(
        `update auth.users set raw_app_meta_data = '{"mezatonline_pilot":true}' where id = '${stranger}';`,
      );
      expect(
        await asUser(owner, "select count(*) from public.read_auction_submissions(true);"),
      ).toBe("0");
      expect(
        await asUser(reviewer, "select count(*) from public.read_auction_submissions(true);"),
      ).toBe("1");
      expect(await asUser(reviewer, decide("changes_requested", 1))).toBe("t");
      expect(await asUser(stranger, save(true))).toBe("t");
      expect(await asUser(reviewer, decide("approved", 1))).toBe("f");
      expect(await asUser(stranger, hold(true))).toBe("f");
      expect(await asUser(reviewer, hold(true))).toBe("t");
      expect(await asUser(reviewer, hold(true))).toBe("t");
      expect(await asUser(reviewer, hold(false))).toBe("f");
      expect(await asUser(reviewer, decide("approved", 2))).toBe("f");
      expect(await sql(read)).toBe("");
      expect(await asUser(stranger, "select count(*) from public.read_auction_item_holds();")).toBe(
        "0",
      );
      expect(await asUser(reviewer, "select reason from public.read_auction_item_holds();")).toBe(
        "Policy decision",
      );
      await sql(
        `update auth.users set raw_app_meta_data = '{"mezatonline_role":"admin"}' where id = '${reviewer}';`,
      );
      expect(await asUser(reviewer, hold(false))).toBe("t");
      expect(
        await asUser(
          reviewer,
          `select public.decide_auction_submission('${submission}','approved',2,' ');`,
        ),
      ).toBe("f");
      expect(await asUser(reviewer, decide("approved", 2))).toBe("t");
      expect(
        await sql(`select string_agg(held::text, ',' order by id)
        from auction_private.auction_item_hold_events where item_id = '${item}';`),
      ).toBe("true,false");
      expect(await asUser(reviewer, decide("approved", 2))).toBe("f");
      expect(await sql(read)).toBe("scheduled");
      await expect(
        asUser(
          stranger,
          `select public.place_auction_offer('${submission}','bid',10000,'${randomUUID()}')->>'errorCode';`,
        ),
      ).resolves.toBe("seller_cannot_bid");
      expect(
        await sql(
          `select string_agg(status, ',' order by id) from auction_private.auction_submission_events where submission_id = '${submission}';`,
        ),
      ).toBe("pending_review,changes_requested,pending_review,approved");
      expect(
        await sql(
          `select count(*) from auction_private.auctions where catalog_item_id = '${item}';`,
        ),
      ).toBe("1");
      await expect(
        asUser(
          stranger,
          `update public.catalog_items set title = 'Replaced' where id = '${item}';`,
        ),
      ).rejects.toThrow(/auction_submission_locked/);
    } finally {
      await sql(`update auth.users set raw_app_meta_data = '{"mezatonline_role":"moderator"}' where id = '${reviewer}';
        delete from auction_private.auction_item_hold_events where item_id = '${item}';
        delete from auction_private.auctions where id = '${submission}';
        delete from auction_private.auction_submissions where id = '${submission}';`).catch(
        () => undefined,
      );
    }
  });
});

describe("global approved auctions", () => {
  it("paginates approved scheduled and live lots and filters price, seller, category and deadline", async () => {
    const term = `feed-${randomUUID()}`;
    const item = randomUUID();
    await sql(`insert into public.catalog_items (id,seller_id,title,category,status)
      values ('${item}','${owner}','Feed item','phones','approved');
      insert into auction_private.auctions
        (slug,title,seller_id,catalog_item_id,published,starts_at,ends_at,opening_kurus,increment_kurus,state)
      values
        ('${term}-near','${term} near','${owner}','${item}',true,now()-interval '1 hour',now()+interval '1 hour',10000,100,'pending'),
        ('${term}-future','${term} future','${stranger}',null,true,now()+interval '2 hours',now()+interval '2 days',30000,100,'pending'),
        ('${term}-private','${term} private','${stranger}',null,false,now()-interval '1 hour',now()+interval '1 hour',10000,100,'pending'),
        ('${term}-closed','${term} closed','${owner}',null,true,now()-interval '1 hour',now()+interval '1 hour',10000,100,'unsold');
      insert into auction_private.auctions (slug,title,seller_id,published,starts_at,ends_at,opening_kurus,increment_kurus)
      select '${term}-row-'||n, '${term} row', '${stranger}', true, now(), now()+interval '3 days',10000,100
      from generate_series(1,24) n;`);
    const feed = (args = "") =>
      sql(
        `set role anon; select slug from public.discover_approved_auctions(search_text => '${term}'${args});`,
      );
    try {
      const list = (await feed()).split("\n");
      expect(list).toHaveLength(25);
      expect(list).toContain(`${term}-near`);
      expect(list).toContain(`${term}-future`);
      expect(list).not.toContain(`${term}-private`);
      expect(list).not.toContain(`${term}-closed`);
      expect((await feed(", page_index => 1")).split("\n")).toHaveLength(2);
      expect(
        await feed(
          ", ending_only => true, max_price => 10000, category_filter => 'electronics', seller_filter => 'Marketplace seller'",
        ),
      ).toBe(`${term}-near`);
      expect(await feed(", category_filter => 'phones', max_price => 9999")).toBe("");
    } finally {
      await sql(`delete from auction_private.auctions where slug like '${term}%';`);
    }
  });
});

describe("member marketplace engagement", () => {
  it("keeps relationships private, deduplicates them, and hides counts for private targets", async () => {
    const listing = randomUUID();
    const username = `member_${stranger.slice(0, 8)}`;
    const save = (kind, target, enabled = true) =>
      `select public.set_marketplace_save('${kind}', '${target}', ${enabled});`;
    const likes = `select total, active, control_target from
      public.read_marketplace_engagement('item', '${listing}');`;
    const follows = `select total, active, control_target from
      public.read_marketplace_engagement('seller', target_username => '${username}');`;

    await sql(`update public.profiles set username = '${username}' where user_id = '${stranger}';
      update public.personal_stores set is_public = true where user_id = '${stranger}';
      insert into public.catalog_items (id, seller_id, title, category, inventory_visibility)
      values ('${listing}', '${stranger}', 'Restored radio', 'phones', 'public');`);
    try {
      expect(await asUser(stranger, save("seller", stranger))).toBe("f");
      expect(await asUser(owner, save("item", listing))).toBe("t");
      expect(await asUser(owner, save("item", listing))).toBe("t");
      expect(await asUser(owner, save("seller", stranger))).toBe("t");
      expect(await asUser(owner, save("seller", stranger))).toBe("t");
      expect(await asUser(owner, likes)).toBe(`1|t|${listing}`);
      expect(await asUser(owner, follows)).toBe(`1|t|${stranger}`);
      expect(await asUser(reviewer, likes)).toBe(`1|f|${listing}`);
      expect(await asUser(stranger, follows)).toBe("1|f|");
      expect(await sql(`set role anon; ${likes}`)).toBe("1|f|");
      expect(await sql(`set role anon; ${follows}`)).toBe("1|f|");
      await expect(asUser(reviewer, "select * from auction_private.item_likes;")).rejects.toThrow(
        /permission denied/,
      );
      await expect(sql(`set role anon; ${save("item", listing)}`)).rejects.toThrow(
        /permission denied/,
      );
      expect(await asUser(reviewer, save("item", listing, false))).toBe("t");
      expect(await asUser(owner, likes)).toBe(`1|t|${listing}`);

      await sql(
        `update public.personal_stores set is_public = false where user_id = '${stranger}';`,
      );
      expect(await sql(`set role anon; ${likes}`)).toBe("");
      expect(await sql(`set role anon; ${follows}`)).toBe("");
      expect(await asUser(reviewer, save("item", listing))).toBe("f");
      expect(await asUser(reviewer, save("seller", stranger))).toBe("f");
      expect(await asUser(owner, save("item", listing, false))).toBe("t");
      expect(await asUser(owner, save("seller", stranger, false))).toBe("t");
    } finally {
      await sql(`delete from public.catalog_items where id = '${listing}';
        update public.personal_stores set is_public = false where user_id = '${stranger}';
        delete from auction_private.seller_follows where seller_id = '${stranger}';`);
    }
  });
});

describe("member order history", () => {
  it("returns auction orders only to the buyer and seller", async () => {
    const lot = randomUUID();
    const slug = `history-${lot}`;
    const read =
      "select kind || ':' || slug || ':' || amount_kurus from public.read_member_order_history();";
    await sql(`insert into auction_private.auctions
      (id, slug, title, seller_id, starts_at, ends_at, opening_kurus, increment_kurus, state, published)
      values ('${lot}', '${slug}', 'History lot', '${owner}', now() - interval '2 hours',
        now() - interval '1 hour', 1000, 100, 'sold', true);
      insert into auction_private.orders (auction_id, buyer_id, amount_kurus, reason, created_at)
      values ('${lot}', '${stranger}', 1500, 'bid', now());`);

    try {
      expect(await asUser(owner, read)).toBe(`sale:${slug}:1500`);
      expect(await asUser(stranger, read)).toBe(`purchase:${slug}:1500`);
      expect(await asUser(reviewer, read)).toBe("");
      await expect(sql(`set role anon; ${read}`)).rejects.toThrow(/permission denied/);
    } finally {
      await sql(`delete from auction_private.auctions where id = '${lot}';`);
    }
  });
});
