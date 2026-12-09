import { randomUUID } from "node:crypto";
import { setTimeout as wait } from "node:timers/promises";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { assertLocalTestDatabase, createLocalPostgres } from "./local-postgres.mjs";

const { sql, asUser, close: closeDatabase } = createLocalPostgres();

const seller = randomUUID();
const buyerA = randomUUID();
const buyerB = randomUUID();
const outsideBuyer = randomUUID();
const quotaBuyer = randomUUID();
const lots = [];

async function lot({
  ends = "interval '1 hour'",
  starts = "interval '-1 hour'",
  reserve = "null",
  visible = true,
} = {}) {
  const id = randomUUID();
  lots.push(id);
  await sql(`insert into auction_private.auctions (
      id, slug, title, seller_id, published, starts_at, ends_at, opening_kurus, increment_kurus, reserve_kurus, buy_now_kurus
    ) values ('${id}', '${id}', 'Pilot lot', '${seller}', ${visible},
      now() + ${starts}, now() + ${ends}, 4000000, 100000, ${reserve}, 7500000);`);
  return id;
}

const asBuyer = asUser;

function offerRpc(id, buyer, kind = "bid", amount = 4000000, request = randomUUID()) {
  return asBuyer(
    buyer,
    `select public.place_auction_offer('${id}', '${kind}', ${amount}, '${request}');`,
  ).then(JSON.parse);
}

async function offer(...args) {
  const result = await offerRpc(...args);
  if (result.errorCode) throw new Error(result.errorCode);
  return result;
}

function close(id) {
  return sql(`select auction_private.close_auction('${id}');`);
}

async function end(id) {
  await sql(
    `update auction_private.auctions set ends_at = now() - interval '1 second' where id = '${id}';`,
  );
}

beforeAll(async () => {
  assertLocalTestDatabase();
  const categorySchema = await sql(
    `select to_regclass('auction_private.catalog_subcategories') is not null
      and exists (select 1 from auction_private.catalog_subcategories where slug = 'phones');`,
  );
  if (categorySchema !== "t") {
    throw new Error(
      "Local Postgres is missing catalog category migrations. Run `pnpm supabase:migrate` or `supabase db reset`, then rerun `pnpm test`.",
    );
  }
  await sql(
    `insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data) values ${[
      seller,
      buyerA,
      buyerB,
      outsideBuyer,
      quotaBuyer,
    ]
      .map(
        (id) =>
          `('${id}', '${id}@example.test', now(), '{"mezatonline_pilot": ${id !== outsideBuyer}}')`,
      )
      .join(", ")};`,
  );
});

afterAll(async () => {
  if (lots.length) {
    await sql(
      `delete from auction_private.auctions where id in (${lots.map((id) => `'${id}'`).join(", ")});`,
    );
  }
  await sql(
    `delete from auction_private.offer_audit_events where actor_id in ('${seller}', '${buyerA}', '${buyerB}', '${quotaBuyer}');
      delete from auction_private.seller_reputation_decisions where user_id = '${seller}';
      delete from auth.users where id in ('${seller}', '${buyerA}', '${buyerB}', '${outsideBuyer}', '${quotaBuyer}');`,
  );
  await closeDatabase();
});

describe("pilot profiles", () => {
  it("keeps profile data private and allows only the owner to read or change it", async () => {
    const username = `pilot_${buyerA.slice(0, 8)}`;
    const provisioned = `select user_id from public.profiles where user_id = '${buyerA}';`;
    expect(await asBuyer(buyerA, provisioned)).toBe(buyerA);
    await asBuyer(
      buyerA,
      `update public.profiles set username = '${username}' where user_id = '${buyerA}';`,
    );
    const read = `select username || ':' || show_followed_collections || ':' || show_purchases from public.profiles where user_id = '${buyerA}';`;
    expect(await asBuyer(buyerA, read)).toBe(`${username}:false:false`);
    expect(await asBuyer(buyerB, read)).toBe("");
    await expect(sql(`set role anon; ${read}`)).rejects.toThrow(/permission denied/);
    expect(
      await asBuyer(
        buyerB,
        `update public.profiles set show_purchases = true where user_id = '${buyerA}' returning user_id;`,
      ),
    ).toBe("");
    await asBuyer(
      buyerA,
      `update public.profiles set show_purchases = true where user_id = '${buyerA}';`,
    );
    expect(await asBuyer(buyerA, read)).toBe(`${username}:false:true`);
  });

  it("rejects profile creation for another user and invalid usernames", async () => {
    await expect(
      asBuyer(buyerB, `insert into public.profiles (user_id) values ('${outsideBuyer}');`),
    ).rejects.toThrow(/row-level security/);
    await expect(
      asBuyer(
        buyerB,
        `update public.profiles set username = 'BAD NAME' where user_id = '${buyerB}';`,
      ),
    ).rejects.toThrow(/profiles_username_format/);
  });
});

describe("seller applications", () => {
  it("lets an applicant submit once and keeps verification decisions read-only", async () => {
    const submit = `insert into public.seller_applications (applicant_id, seller_type, display_name, city) values ('${seller}', 'individual', 'Test seller', 'Istanbul');`;
    const read = `select status from public.seller_applications where applicant_id = '${seller}';`;
    await asBuyer(seller, submit);
    expect(await asBuyer(seller, read)).toBe("pending");
    expect(await asBuyer(buyerB, read)).toBe("");
    await expect(asBuyer(seller, submit)).rejects.toThrow(/duplicate key/);
    expect(
      await asBuyer(
        seller,
        `update public.seller_applications set status = 'verified' where applicant_id = '${seller}' returning status;`,
      ),
    ).toBe("");
    expect(await asBuyer(seller, read)).toBe("pending");
    await sql(
      `update public.seller_applications set status = 'verified' where applicant_id = '${seller}';`,
    );
    expect(await asBuyer(seller, read)).toBe("verified");
  });

  it("blocks impersonation, forged verification, and incomplete business applications", async () => {
    await expect(
      asBuyer(
        buyerB,
        `insert into public.seller_applications (applicant_id, seller_type, display_name, city) values ('${outsideBuyer}', 'individual', 'Test seller', 'Istanbul');`,
      ),
    ).rejects.toThrow(/row-level security/);
    await expect(
      asBuyer(
        buyerB,
        `insert into public.seller_applications (applicant_id, seller_type, display_name, city, status) values ('${buyerB}', 'individual', 'Test seller', 'Istanbul', 'verified');`,
      ),
    ).rejects.toThrow(/permission denied/);
    await expect(
      asBuyer(
        buyerB,
        `insert into public.seller_applications (applicant_id, seller_type, display_name, city) values ('${buyerB}', 'business', 'Test seller', 'Istanbul');`,
      ),
    ).rejects.toThrow(/seller_applications_business_name/);
  });
});

describe("pilot role scopes", () => {
  it("reads trusted roles, limits moderator scope, and applies revocation immediately", async () => {
    const scopes =
      "select public.has_pilot_scope('review_sellers')::text || ':' || public.has_pilot_scope('manage_roles')::text;";
    expect(await asBuyer(buyerA, scopes)).toBe("false:false");
    await sql(
      `update auth.users set raw_user_meta_data = '{"mezatonline_role":"admin"}' where id = '${buyerA}';`,
    );
    expect(
      await asBuyer(
        buyerA,
        `set request.jwt.claims = '{"app_metadata":{"mezatonline_role":"admin"}}'; ${scopes}`,
      ),
    ).toBe("false:false");
    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"mezatonline_role":"moderator"}' where id = '${buyerA}';`,
    );
    expect(await asBuyer(buyerA, scopes)).toBe("true:false");
    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"mezatonline_role":"admin"}' where id = '${buyerA}';`,
    );
    expect(await asBuyer(buyerA, scopes)).toBe("true:true");
    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data - 'mezatonline_role' where id = '${buyerA}';`,
    );
    expect(await asBuyer(buyerA, scopes)).toBe("false:false");
  });

  it("allows a moderator to read and decide a pending seller application once", async () => {
    await asBuyer(
      buyerB,
      `insert into public.seller_applications (applicant_id, seller_type, display_name, city) values ('${buyerB}', 'individual', 'Review fixture', 'Istanbul');`,
    );
    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"mezatonline_role":"moderator"}' where id = '${outsideBuyer}';`,
    );
    await asBuyer(
      outsideBuyer,
      `insert into public.seller_applications (applicant_id, seller_type, display_name, city) values ('${outsideBuyer}', 'individual', 'Moderator fixture', 'Istanbul');`,
    );
    expect(
      await asBuyer(
        outsideBuyer,
        `update public.seller_applications set status = 'verified' where applicant_id = '${outsideBuyer}' returning status;`,
      ),
    ).toBe("");
    const read = `select status from public.seller_applications where applicant_id = '${buyerB}';`;
    expect(await asBuyer(outsideBuyer, read)).toBe("pending");
    await expect(
      asBuyer(
        outsideBuyer,
        `update public.seller_applications set display_name = 'Changed' where applicant_id = '${buyerB}';`,
      ),
    ).rejects.toThrow(/permission denied/);
    expect(
      await asBuyer(
        outsideBuyer,
        `update public.seller_applications set status = 'verified' where applicant_id = '${buyerB}' returning status;`,
      ),
    ).toBe("verified");
    expect(
      await asBuyer(
        outsideBuyer,
        `update public.seller_applications set status = 'rejected' where applicant_id = '${buyerB}' returning status;`,
      ),
    ).toBe("");
    expect(await asBuyer(buyerB, read)).toBe("verified");
    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data - 'mezatonline_role' where id = '${outsideBuyer}';`,
    );
    expect(await asBuyer(outsideBuyer, read)).toBe("");
  });
});

describe("catalog drafts", () => {
  it("lets members own and edit drafts while rejecting other writers and excluded items", async () => {
    const sellerId = randomUUID();
    await sql(
      `insert into auth.users (id, email, email_confirmed_at) values ('${sellerId}', '${sellerId}@example.test', now());`,
    );
    try {
      await sql(
        `insert into public.seller_applications (applicant_id, seller_type, display_name, business_name, city, status) values ('${sellerId}', 'business', 'Catalog seller', 'Catalog shop', 'Istanbul', 'verified');`,
      );
      const create = (user, category) =>
        `insert into public.catalog_items (seller_id, title, category) values ('${user}', 'Test clock', '${category}') returning id;`;
      for (const member of [buyerA, buyerB]) {
        expect(await asBuyer(member, create(member, "clocks-and-watches"))).toMatch(
          /^[a-f0-9-]{36}$/,
        );
        expect(await asBuyer(member, "select is_public from public.personal_stores;")).toBe("f");
      }
      await expect(asBuyer(buyerA, create(buyerB, "clocks-and-watches"))).rejects.toThrow(
        /row-level security/,
      );
      await expect(asBuyer(sellerId, create(sellerId, "archaeological-material"))).rejects.toThrow(
        /catalog_items_category/,
      );
      await expect(asBuyer(sellerId, create(sellerId, "electronics"))).rejects.toThrow(
        /catalog_items_category/,
      );
      await expect(asBuyer(sellerId, create(sellerId, "phones"))).resolves.toMatch(
        /^[a-f0-9-]{36}$/,
      );
      const id = await asBuyer(sellerId, create(sellerId, "clocks-and-watches"));
      const read = `select title from public.catalog_items where id = '${id}';`;
      expect(await asBuyer(buyerA, read)).toBe("");
      expect(
        await asBuyer(
          buyerA,
          `update public.catalog_items set title = 'Other account' where id = '${id}' returning id;`,
        ),
      ).toBe("");
      await asBuyer(
        sellerId,
        `update public.catalog_items set title = 'Edited clock' where id = '${id}';`,
      );
      expect(await asBuyer(sellerId, read)).toBe("Edited clock");
    } finally {
      await sql(`delete from auth.users where id = '${sellerId}';`);
    }
  });
});

describe("catalog moderation", () => {
  it("tracks revisions and decisions and freezes items while review is pending", async () => {
    const owner = randomUUID();
    const reviewer = randomUUID();
    const item = randomUUID();
    await sql(`insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data) values
      ('${owner}', '${owner}@example.test', now(), '{"mezatonline_role":"admin"}'),
      ('${reviewer}', '${reviewer}@example.test', now(), '{"mezatonline_role":"moderator"}');`);
    try {
      await sql(`insert into public.seller_applications
        (applicant_id, seller_type, display_name, city, status)
        values ('${owner}', 'individual', 'Catalog seller', 'Istanbul', 'verified');`);
      await asBuyer(
        owner,
        `insert into public.catalog_items (id, seller_id, title, category)
        values ('${item}', '${owner}', 'Review clock', 'clocks-and-watches');`,
      );
      const transition = (actor, status, note = "", revision = "null", itemId = item) =>
        asBuyer(
          actor,
          `select public.transition_catalog_item('${itemId}', '${status}', '${note}', ${revision});`,
        );
      const edit = `update public.catalog_items set title = 'Revised clock' where id = '${item}' returning title;`;
      const read = `select status from public.catalog_items where id = '${item}';`;
      const history = `select status || ':' || note from public.catalog_item_reviews
        where item_id = '${item}' order by id;`;
      const image = `${owner}/${item}/review.png`;
      const readImage = `select public.can_read_catalog_image('${image}');`;
      const writeImage = `select public.can_write_catalog_image('${image}');`;

      expect(await asBuyer(reviewer, read)).toBe("");
      expect(await asBuyer(owner, writeImage)).toBe("t");
      await expect(
        asBuyer(owner, `update public.catalog_items set status = 'approved' where id = '${item}';`),
      ).rejects.toThrow(/permission denied/);
      expect(await transition(reviewer, "pending_review")).toBe("f");
      expect(await transition(owner, "pending_review")).toBe("t");
      expect(await asBuyer(owner, edit)).toBe("");
      expect(await asBuyer(owner, writeImage)).toBe("f");
      expect(await asBuyer(buyerA, readImage)).toBe("f");
      expect(await asBuyer(reviewer, readImage)).toBe("t");
      expect(await asBuyer(reviewer, read)).toBe("pending_review");
      expect(await asBuyer(reviewer, history)).toBe("pending_review:");
      expect(await asBuyer(buyerA, history)).toBe("");
      expect(await transition(owner, "approved", "", 1)).toBe("f");
      expect(await transition(buyerA, "approved", "", 1)).toBe("f");
      expect(await transition(reviewer, "changes_requested", "Better photo needed", 1)).toBe("t");
      expect(await asBuyer(reviewer, readImage)).toBe("f");
      expect(await asBuyer(reviewer, history)).toBe("");
      expect(await asBuyer(owner, edit)).toBe("Revised clock");
      expect(await asBuyer(owner, writeImage)).toBe("t");
      expect(await transition(owner, "pending_review")).toBe("t");
      expect(await transition(reviewer, "approved", "", 1)).toBe("f");
      const results = await Promise.all([
        transition(reviewer, "approved", "", 2),
        transition(reviewer, "approved", "", 2),
      ]);
      expect(results.sort()).toEqual(["f", "t"]);
      expect(await asBuyer(owner, read)).toBe("approved");
      expect(await asBuyer(owner, edit)).toBe("");
      expect(await asBuyer(buyerA, read)).toBe("");
      expect(await asBuyer(owner, history)).toBe(
        "pending_review:\nchanges_requested:Better photo needed\npending_review:\napproved:",
      );
      expect(await asBuyer(buyerA, history)).toBe("");

      const declined = randomUUID();
      await asBuyer(
        owner,
        `insert into public.catalog_items (id, seller_id, title, category)
        values ('${declined}', '${owner}', 'Second clock', 'clocks-and-watches');`,
      );
      expect(await transition(owner, "pending_review", "", "null", declined)).toBe("t");
      expect(await transition(reviewer, "rejected", "Insufficient provenance", 1, declined)).toBe(
        "t",
      );
      expect(await transition(owner, "pending_review", "", "null", declined)).toBe("f");
    } finally {
      await sql(`delete from auth.users where id in ('${owner}', '${reviewer}');`);
    }
  });
});

describe("catalog discovery", () => {
  it("paginates over ties and filters approved published lots only", async () => {
    const owner = randomUUID();
    const term = `browse-${randomUUID()}`;
    await sql(`insert into auth.users (id, email, email_confirmed_at)
      values ('${owner}', '${owner}@example.test', now());`);
    try {
      await sql(`insert into public.seller_applications (applicant_id, seller_type, display_name, city, status)
        values ('${owner}', 'individual', 'Catalog test seller', 'Istanbul', 'verified');
        with items as (
          insert into public.catalog_items (seller_id, title, category, status)
          select '${owner}', '${term}-' || lpad(n::text, 2, '0'),
            case when n = 26 then 'collectibles' else 'art-and-prints' end,
            case when n = 28 then 'draft' else 'approved' end
          from generate_series(1, 28) as n
          returning id, title
        )
        insert into auction_private.auctions (
          slug, title, seller_id, published, starts_at, ends_at, opening_kurus, increment_kurus, catalog_item_id
        )
        select title, title, '${owner}', right(title, 2)::int <= 26,
          now() - interval '1 hour', now() + interval '1 hour', 10000, 100, id
        from items;`);
      const browse = (filters = "") =>
        sql(`set role anon;
        select slug from public.discover_catalog(search_text => '${term}'${filters});`);
      const filtered =
        ", category_filter => 'art-and-prints', seller_filter => 'test seller', auction_filter => 'open', max_price => 10000, sort_order => 'price_asc'";
      const first = (await browse(filtered)).split("\n");
      expect(first).toHaveLength(25);
      expect(first[0]).toBe(`${term}-01`);
      expect(first[23]).toBe(`${term}-24`);
      expect(await browse(`${filtered}, page_index => 1`)).toBe(`${term}-25`);
      expect(await browse(`${filtered}, page_index => 2`)).toBe("");
      expect(await browse(", category_filter => 'collectibles'")).toBe(`${term}-26`);
      const readPublicLot = async (number) =>
        JSON.parse(
          await sql(
            `set role anon; select coalesce(public.read_auction('${term}-${number}'), 'null'::jsonb);`,
          ),
        );
      expect(await readPublicLot("26")).toMatchObject({
        listing: { category: "collectibles", sellerName: "Catalog test seller" },
      });
      expect(await readPublicLot("27")).toBeNull();
      expect(
        await browse(", category_filter => 'antiques-and-collectibles', page_index => 1"),
      ).toBe(`${term}-25\n${term}-26`);
      expect(await browse(", max_price => 9999")).toBe("");
      expect(await browse(", category_filter => 'unrecognized'")).toBe("");
      await expect(
        sql(`update auction_private.auctions set published = true where slug = '${term}-28';`),
      ).rejects.toThrow(/catalog_item_not_eligible/);
      expect(await browse(", page_index => 1")).toBe(`${term}-25\n${term}-26`);
    } finally {
      await sql(`delete from auction_private.auctions where seller_id = '${owner}';
        delete from auth.users where id = '${owner}';`);
    }
  });
});

describe("auction database", () => {
  it("settles a due lot through pg_cron and safely reruns the closing job", async () => {
    const id = await lot();
    await offer(id, buyerA);
    expect(await close(id)).toBe("pending");
    await end(id);
    await expect(offer(id, buyerB, "bid", 4100000)).rejects.toThrow(/auction_not_open/);

    const state = () => sql(`select state from auction_private.auctions where id = '${id}';`);
    await expect.poll(state, { interval: 250, timeout: 25000 }).toBe("sold");
    await sql("select auction_private.close_due_auctions();");
    await sql("select auction_private.close_due_auctions();");

    expect(
      await sql(
        `select amount_kurus || ':' || reason from auction_private.orders where auction_id = '${id}';`,
      ),
    ).toBe("4000000:bid");
    expect(
      await sql(`select count(*) from auction_private.outbox
        where auction_id = '${id}' and event_type = 'auction_closed';`),
    ).toBe("1");
  });

  it("broadcasts private refresh signals for bids and both closing paths", async () => {
    const bidLot = await lot();
    const purchaseLot = await lot();
    const unpublished = await lot({ visible: false });
    const broadcasts = (id) =>
      sql(`select event || ':' || private::text || ':' || (payload - 'id')::text
      from realtime.messages where topic = 'auction:${id}' order by inserted_at;`);

    await offer(bidLot, buyerA);
    expect(await broadcasts(bidLot)).toBe("auction_changed:true:{}");
    await end(bidLot);
    expect(await close(bidLot)).toBe("sold");
    expect(await broadcasts(bidLot)).toBe("auction_changed:true:{}\nauction_changed:true:{}");

    await offer(purchaseLot, buyerB, "buy_now", 7500000);
    expect(await broadcasts(purchaseLot)).toBe("auction_changed:true:{}");
    await expect(offer(unpublished, buyerA)).rejects.toThrow(/auction_missing/);
    expect(await broadcasts(unpublished)).toBe("");
  });

  it("extends a late accepted bid once and ignores early, rejected, and replayed bids", async () => {
    const early = await lot();
    const late = await lot({ ends: "interval '1 minute'" });
    const readDeadline = (id) =>
      sql(`select ends_at from auction_private.auctions where id = '${id}';`);
    const earlyDeadline = await readDeadline(early);
    await offer(early, buyerA);
    expect(await readDeadline(early)).toBe(earlyDeadline);

    const original = await readDeadline(late);
    await expect(offer(late, buyerA, "bid", 1)).rejects.toThrow(/bid_too_low/);
    expect(await readDeadline(late)).toBe(original);

    const requests = [randomUUID(), randomUUID()];
    const bidders = [buyerA, buyerB];
    const concurrent = await Promise.allSettled(
      bidders.map((buyer, index) => offer(late, buyer, "bid", 4000000, requests[index])),
    );
    expect(concurrent.map((result) => result.status).sort()).toEqual(["fulfilled", "rejected"]);
    const winnerIndex = concurrent.findIndex((result) => result.status === "fulfilled");
    const accepted = concurrent[winnerIndex].value;
    const extended = await readDeadline(late);
    expect(Date.parse(extended)).toBe(Date.parse(accepted.acceptedAt) + 120000);
    expect(await offer(late, bidders[winnerIndex], "bid", 4000000, requests[winnerIndex])).toEqual(
      accepted,
    );
    expect(await readDeadline(late)).toBe(extended);
  });

  it("caps every subsequent extension at ten minutes past the original deadline", async () => {
    const id = await lot({ ends: "interval '1 minute'" });
    await offer(id, buyerA);
    const cap = await sql(`update auction_private.auctions
      set extension_base_ends_at = statement_timestamp() - interval '9 minutes',
        ends_at = statement_timestamp() + interval '30 seconds'
      where id = '${id}' returning extension_base_ends_at + interval '10 minutes';`);

    await offer(id, buyerB, "bid", 4100000);
    const deadline = () => sql(`select ends_at from auction_private.auctions where id = '${id}';`);
    expect(await deadline()).toBe(cap);
    await offer(id, buyerA, "bid", 4200000);
    expect(await deadline()).toBe(cap);
  });

  it("accepts only one of two simultaneous equal bids and enforces the next increment", async () => {
    const id = await lot();
    const outcomes = await Promise.allSettled([offer(id, buyerA), offer(id, buyerB)]);
    expect(outcomes.map(({ status }) => status).sort()).toEqual(["fulfilled", "rejected"]);
    const rejected = outcomes.find(({ status }) => status === "rejected");
    expect(rejected?.reason.message).toBe("bid_too_low");
    const higher = await offer(id, buyerB, "bid", 4100000);
    expect(higher.amountKurus).toBe(4100000);
    await expect(offer(id, buyerA, "buy_now", 7500000)).rejects.toThrow(/buy_now_unavailable/);
  });

  it("replays the original bid after closure and rejects different content under the same key", async () => {
    const id = await lot();
    const request = randomUUID();
    const [first, replay] = await Promise.all([
      offer(id, buyerA, "bid", 4000000, request),
      offer(id, buyerA, "bid", 4000000, request),
    ]);
    expect(replay).toEqual(first);
    await end(id);
    expect(await close(id)).toBe("sold");
    expect(await offer(id, buyerA, "bid", 4000000, request)).toEqual(first);
    expect(
      await sql(`select count(*)
        from auction_private.bids as bid
        join auction_private.outbox as event
          on event.auction_id = bid.auction_id
          and event.event_type = 'bid_placed'
          and event.event_key = bid.id
          and event.created_at = bid.placed_at
        join auction_private.offer_requests as request
          on request.auction_id = bid.auction_id
          and request.buyer_id = bid.buyer_id
          and request.amount_kurus = bid.amount_kurus
          and request.kind = 'bid'
        where bid.auction_id = '${id}' and request.request_id = '${request}';`),
    ).toBe("1");
    await expect(offer(id, buyerA, "bid", 4100000, request)).rejects.toThrow(/request_conflict/);
    expect(await sql(`select count(*) from auction_private.bids where auction_id = '${id}';`)).toBe(
      "1",
    );
  });

  it("creates one order for simultaneous buy-now requests", async () => {
    const id = await lot();
    const buyers = [buyerA, buyerB];
    const requests = [randomUUID(), randomUUID()];
    const outcomes = await Promise.allSettled([
      offer(id, buyers[0], "buy_now", 7500000, requests[0]),
      offer(id, buyers[1], "buy_now", 7500000, requests[1]),
    ]);
    expect(outcomes.map(({ status }) => status).sort()).toEqual(["fulfilled", "rejected"]);
    const winnerIndex = outcomes.findIndex(({ status }) => status === "fulfilled");
    expect(outcomes[1 - winnerIndex].reason.message).toBe("auction_not_open");
    expect(await offer(id, buyers[winnerIndex], "buy_now", 7500000, requests[winnerIndex])).toEqual(
      outcomes[winnerIndex].value,
    );
    expect(
      await sql(`select count(*) from auction_private.orders where auction_id = '${id}';`),
    ).toBe("1");
    expect(await close(id)).toBe("sold");
    expect(
      await sql(`select count(*)
        from auction_private.orders as purchase
        join auction_private.outbox as event
          on event.auction_id = purchase.auction_id
          and event.event_type = 'auction_closed'
          and event.event_key = purchase.auction_id
          and event.created_at = purchase.created_at
        join auction_private.offer_requests as request
          on request.auction_id = purchase.auction_id
          and request.buyer_id = purchase.buyer_id
          and request.amount_kurus = purchase.amount_kurus
          and request.kind = purchase.reason
        where purchase.auction_id = '${id}' and purchase.reason = 'buy_now';`),
    ).toBe("1");
  });

  it("serializes bid against buy-now and closes exactly once", async () => {
    const id = await lot();
    const outcomes = await Promise.allSettled([
      offer(id, buyerA),
      offer(id, buyerB, "buy_now", 7500000),
    ]);
    expect(outcomes.map(({ status }) => status).sort()).toEqual(["fulfilled", "rejected"]);
    const [bid, purchase] = outcomes;
    const bidWon = bid.status === "fulfilled";
    expect(bidWon ? purchase.reason.message : bid.reason.message).toBe(
      bidWon ? "buy_now_unavailable" : "auction_not_open",
    );
    expect(await sql(`select count(*) from auction_private.bids where auction_id = '${id}';`)).toBe(
      bidWon ? "1" : "0",
    );
    await end(id);
    expect(await Promise.all([close(id), close(id)])).toEqual(["sold", "sold"]);
    expect(
      await sql(
        `select buyer_id, amount_kurus, reason from auction_private.orders where auction_id = '${id}';`,
      ),
    ).toBe(bidWon ? `${buyerA}|4000000|bid` : `${buyerB}|7500000|buy_now`);
    expect(
      await sql(
        `select count(*) from auction_private.outbox where auction_id = '${id}' and event_type = 'auction_closed';`,
      ),
    ).toBe("1");
  });

  it("rejects a bid that reaches the row before cutoff but obtains the lock after it", async () => {
    const id = await lot();
    const blocker = `pilot-lock-${id}`;
    const lock = sql(`set application_name = '${blocker}'; begin;
    update auction_private.auctions set ends_at = clock_timestamp() + interval '1 second' where id = '${id}';
    select pg_sleep(2); commit;`);
    try {
      const limit = Date.now() + 800;
      let waiting = false;
      while (Date.now() < limit && !waiting) {
        waiting =
          (await sql(`select exists (select 1 from pg_stat_activity
        where application_name = '${blocker}' and wait_event = 'PgSleep');`)) === "t";
        if (!waiting) await wait(15);
      }
      expect(waiting).toBe(true);
      await expect(offer(id, buyerA)).rejects.toThrow(/auction_not_open/);
      expect(await close(id)).toBe("unsold");
    } finally {
      await lock;
    }
  });

  it("derives public phases from database time and rejects fresh offers after settlement", async () => {
    const upcoming = await lot({ starts: "interval '5 minutes'" });
    const active = await lot();
    const readPhase = (id) => `select public.read_auction('${id}')->>'state';`;
    expect(await sql(`set role anon; ${readPhase(upcoming)}`)).toBe("scheduled");
    expect(await sql(`set role anon; ${readPhase(active)}`)).toBe("open");
    expect(await close(active)).toBe("pending");

    await offer(active, buyerA, "bid", 4000000);
    await expect(offer(active, buyerB, "bid", 4099999)).rejects.toThrow(/bid_too_low/);
    await expect(offer(active, buyerB, "bid", 4100000)).resolves.toMatchObject({
      amountKurus: 4100000,
    });

    expect(
      await sql(`begin;
        update auction_private.auctions set ends_at = now() - interval '1 second'
          where id = '${active}';
        set local role anon;
        ${readPhase(active)}
        commit;`),
    ).toBe("closing");
    expect(await close(active)).toBe("sold");
    expect(await sql(`set role anon; ${readPhase(active)}`)).toBe("sold");
    await expect(offer(active, buyerA, "bid", 4200000)).rejects.toThrow(/auction_not_open/);

    const empty = await lot({ ends: "interval '-1 second'" });
    expect(await close(empty)).toBe("unsold");
    expect(await sql(`set role anon; ${readPhase(empty)}`)).toBe("unsold");
    await expect(offer(empty, buyerA, "buy_now", 7500000)).rejects.toThrow(/auction_not_open/);
  });

  it("rejects early, expired, seller, below-opening and unpublished offers", async () => {
    await expect(offer(await lot({ starts: "interval '1 minute'" }), buyerA)).rejects.toThrow(
      /auction_not_open/,
    );
    await expect(offer(await lot({ ends: "interval '-1 second'" }), buyerA)).rejects.toThrow(
      /auction_not_open/,
    );
    await expect(offer(await lot(), seller)).rejects.toThrow(/seller_cannot_bid/);
    await expect(offer(await lot(), buyerA, "bid", 3900000)).rejects.toThrow(/bid_too_low/);
    await expect(offer(await lot({ visible: false }), buyerA)).rejects.toThrow(/auction_missing/);
    await expect(offer(await lot(), outsideBuyer)).rejects.toThrow(/pilot_membership_required/);
    await expect(
      sql(
        `set role anon; select public.place_auction_offer('${await lot()}', 'bid', 4000000, '${randomUUID()}');`,
      ),
    ).rejects.toThrow(/permission denied/);
  });

  it("evaluates reserve and hides private fields and other buyers’ orders", async () => {
    const id = await lot({ reserve: 4500000 });
    await offer(id, buyerA, "bid", 4400000);
    await end(id);
    expect(await close(id)).toBe("unsold");
    const empty = await lot({ ends: "interval '-1 second'" });
    expect(await close(empty)).toBe("unsold");
    const exact = await lot({ reserve: 4500000 });
    await offer(exact, buyerA, "bid", 4500000);
    await end(exact);
    expect(await close(exact)).toBe("sold");
    const guest = JSON.parse(await sql(`set role anon; select public.read_auction('${exact}');`));
    expect(guest.state).toBe("sold");
    expect(guest).not.toHaveProperty("reserveKurus");
    expect(guest).not.toHaveProperty("order");
    expect(guest.bids.some((bid) => "buyerId" in bid)).toBe(false);
    const anotherBuyer = JSON.parse(
      await asBuyer(buyerB, `select public.read_auction('${exact}');`),
    );
    expect(anotherBuyer).not.toHaveProperty("order");
    const winner = JSON.parse(await asBuyer(buyerA, `select public.read_auction('${exact}');`));
    expect(winner.order.amountKurus).toBe(4500000);
    await expect(asBuyer(buyerA, "select * from auction_private.bids;")).rejects.toThrow(
      /permission denied/,
    );
    await expect(
      asBuyer(buyerA, `select auction_private.close_auction('${exact}');`),
    ).rejects.toThrow(/permission denied/);
  });
});

describe("offer abuse controls", () => {
  it("records accepted bids and self-offer denials with allowlisted fields", async () => {
    const id = await lot();
    const request = randomUUID();
    const denied = randomUUID();
    const accepted = await offerRpc(id, buyerA, "bid", 4000000, request);
    expect(accepted).toMatchObject({ amountKurus: 4000000, kind: "bid" });
    expect(await offerRpc(id, buyerA, "bid", 4000000, request)).toEqual(accepted);
    expect(await offerRpc(id, seller, "bid", 4100000)).toEqual({ errorCode: "seller_cannot_bid" });
    expect(await offerRpc(id, seller, "buy_now", 7500000, denied)).toEqual({
      errorCode: "seller_cannot_bid",
    });

    const records = JSON.parse(
      await sql(`select jsonb_agg(to_jsonb(event) - 'id' - 'occurred_at' order by id)
        from auction_private.offer_audit_events event where auction_id = '${id}';`),
    );
    expect(records).toEqual([
      {
        actor_id: buyerA,
        auction_id: id,
        offer_kind: "bid",
        outcome: "accepted",
        request_id: request,
      },
      {
        actor_id: seller,
        auction_id: id,
        offer_kind: "bid",
        outcome: "seller_cannot_bid",
        request_id: expect.any(String),
      },
      {
        actor_id: seller,
        auction_id: id,
        offer_kind: "buy_now",
        outcome: "seller_cannot_bid",
        request_id: denied,
      },
    ]);
    await expect(
      asBuyer(seller, "select * from auction_private.offer_audit_events;"),
    ).rejects.toThrow(/permission denied/);
    await expect(
      asBuyer(
        buyerA,
        `select auction_private.execute_offer('${id}', 'bid', 4100000, '${randomUUID()}');`,
      ),
    ).rejects.toThrow(/permission denied/);
  });

  it("shares one quota across connections, lots, and offer kinds and renews it after a minute", async () => {
    const bidLot = await lot();
    const buyLot = await lot();
    const attempts = await Promise.all(
      Array.from({ length: 32 }, (_, index) =>
        index % 2 === 0
          ? offerRpc(bidLot, quotaBuyer, "bid", 1)
          : offerRpc(buyLot, quotaBuyer, "buy_now", 1),
      ),
    );
    expect(attempts.filter(({ errorCode }) => errorCode === "rate_limited")).toHaveLength(2);
    expect(
      attempts.filter(({ errorCode }) =>
        ["bid_too_low", "buy_now_unavailable"].includes(errorCode),
      ),
    ).toHaveLength(30);
    expect(
      await sql(`select count(*) from auction_private.offer_audit_events
        where actor_id = '${quotaBuyer}' and outcome = 'rate_limited';`),
    ).toBe("1");
    expect(await offerRpc(bidLot, buyerB)).toMatchObject({ amountKurus: 4000000, kind: "bid" });
    await sql(`update auction_private.offer_rate_windows
      set window_started_at = now() - interval '60 seconds' where actor_id = '${quotaBuyer}';`);
    expect(await offerRpc(buyLot, quotaBuyer, "buy_now", 7500000)).toMatchObject({
      amountKurus: 7500000,
      kind: "buy_now",
    });
  });
});

describe("marketplace favorites and seller follows", () => {
  it("deduplicates saves, isolates accounts, and allows removal after publication ends", async () => {
    const owner = randomUUID();
    const item = randomUUID();
    const auction = randomUUID();
    const save = (actor, kind, target, enabled) =>
      asBuyer(actor, `select public.set_marketplace_save('${kind}', '${target}', ${enabled});`);
    const list = (actor) =>
      asBuyer(
        actor,
        "select kind || ':' || coalesce(title, 'unavailable') from public.read_marketplace_saves();",
      );
    const state = (actor) =>
      asBuyer(
        actor,
        `select saved::text || ':' || following::text from public.read_auction_save_state('${auction}');`,
      );
    await sql(`insert into auth.users (id, email, email_confirmed_at)
      values ('${owner}', '${owner}@example.test', now());`);
    try {
      await sql(`insert into public.seller_applications
        (applicant_id, seller_type, display_name, city, status)
        values ('${owner}', 'individual', 'Saved seller', 'Istanbul', 'verified');
        insert into public.catalog_items (id, seller_id, title, category, status)
        values ('${item}', '${owner}', 'Saved lot', 'collectibles', 'approved');
        insert into auction_private.auctions (
          id, slug, title, seller_id, published, starts_at, ends_at, opening_kurus, increment_kurus, catalog_item_id
        ) values ('${auction}', '${auction}', 'Saved lot', '${owner}', true,
          now(), now() + interval '1 hour', 10000, 100, '${item}');`);
      expect(await state(buyerA)).toBe("false:false");
      for (const [kind, target] of [
        ["auction", auction],
        ["seller", owner],
      ]) {
        const results = await Promise.all([
          save(buyerA, kind, target, true),
          save(buyerA, kind, target, true),
        ]);
        expect(results).toEqual(["t", "t"]);
      }
      expect(await state(buyerA)).toBe("true:true");
      expect(await state(buyerB)).toBe("false:false");
      expect(await list(buyerA)).toBe("auction:Saved lot\nseller:Saved seller");
      expect(await list(buyerB)).toBe("");
      expect(await save(buyerB, "auction", auction, false)).toBe("t");
      expect(await save(buyerB, "seller", owner, false)).toBe("t");
      expect(await state(buyerA)).toBe("true:true");
      expect(await save(buyerB, "seller", outsideBuyer, true)).toBe("f");

      await sql(`update auction_private.auctions set published = false where id = '${auction}';
        update public.seller_applications set status = 'rejected' where applicant_id = '${owner}';`);
      expect(await state(buyerA)).toBe("");
      expect(await save(buyerB, "auction", auction, true)).toBe("f");
      expect(await save(buyerB, "seller", owner, true)).toBe("f");
      expect(await list(buyerA)).toBe("auction:unavailable\nseller:unavailable");
      expect(await save(buyerA, "auction", auction, false)).toBe("t");
      expect(await save(buyerA, "seller", owner, false)).toBe("t");
      expect(await list(buyerA)).toBe("");
      await expect(
        sql("set role anon; select * from public.read_marketplace_saves();"),
      ).rejects.toThrow(/permission denied/);
    } finally {
      await sql(`delete from auction_private.auctions where id = '${auction}';
        delete from auth.users where id = '${owner}';`);
    }
  });
});

describe("winner checkout", () => {
  beforeAll(async () => {
    await sql(
      `delete from auction_private.offer_rate_windows where actor_id in ('${buyerA}', '${buyerB}');`,
    );
  });

  it("rounds commission to kuruş and shares an immutable breakdown with both histories", async () => {
    const id = await lot();
    await sql(`update auction_private.auctions
      set seller_commission_bps = 500, buyer_shipping_kurus = 101, buyer_tax_kurus = 7
      where id = '${id}';`);
    await offer(id, buyerB, "bid", 4000010);
    await end(id);
    expect(await close(id)).toBe("sold");

    await sql(`update auction_private.auctions
      set seller_commission_bps = 0, buyer_shipping_kurus = 0, buyer_tax_kurus = 0
      where id = '${id}';`);
    await expect(
      sql(`update auction_private.orders set buyer_tax_kurus = 0 where auction_id = '${id}';`),
    ).rejects.toThrow(/order_costs_are_immutable/);

    const checkout = `select breakdown from public.read_winner_order('${id}');`;
    const history = (kind) =>
      `select breakdown from public.read_member_order_history()
      where slug = '${id}' and kind = '${kind}';`;
    const breakdown = {
      buyerTotal: 4000118,
      commission: 200001,
      price: 4000010,
      sellerTotal: 3800009,
      shipping: 101,
      tax: 7,
    };
    expect(JSON.parse(await asBuyer(buyerB, checkout))).toEqual(breakdown);
    expect(JSON.parse(await asBuyer(buyerB, history("purchase")))).toEqual(breakdown);
    expect(JSON.parse(await asBuyer(seller, history("sale")))).toEqual(breakdown);
  });

  it.each(["bid", "buy_now"])("handles retries and privacy after a %s win", async (kind) => {
    const id = await lot();
    const amount = kind === "bid" ? 4000000 : 7500000;
    await offer(id, buyerA, kind, amount);
    if (kind === "bid") {
      await end(id);
      expect(await close(id)).toBe("sold");
      expect(await close(id)).toBe("sold");
    }

    const read = `select status || ':' || amount_kurus from public.read_winner_order('${id}');`;
    const pay = (request, decline = false) =>
      `select public.simulate_winner_payment('${id}', '${request}', ${decline});`;

    expect(await asBuyer(buyerB, read)).toBe("");
    expect(await asBuyer(seller, read)).toBe("");
    expect(await asBuyer(buyerB, pay(randomUUID()))).toBe("");
    expect(await asBuyer(buyerA, read)).toBe(`awaiting_payment:${amount}`);
    expect(
      JSON.parse(await asBuyer(buyerA, `select breakdown from public.read_winner_order('${id}');`)),
    ).toEqual({
      buyerTotal: amount,
      commission: 0,
      price: amount,
      sellerTotal: amount,
      shipping: 0,
      tax: 0,
    });

    const declined = randomUUID();
    expect(await asBuyer(buyerA, pay(declined, true))).toBe("declined");
    expect(await asBuyer(buyerA, pay(declined))).toBe("declined");
    expect(await asBuyer(buyerA, read)).toBe(`awaiting_payment:${amount}`);

    const results = await Promise.all(
      [randomUUID(), randomUUID()].map((key) => asBuyer(buyerA, pay(key))),
    );
    expect(results).toEqual(["paid", "paid"]);
    expect(await asBuyer(buyerA, read)).toBe(`paid:${amount}`);
    expect(
      await sql(`select result || ':' || count(*) from auction_private.order_payment_attempts
        where auction_id = '${id}' group by result order by result;`),
    ).toBe("declined:1\npaid:1");
    expect(
      await sql(
        `select count(*) from auction_private.order_lifecycle_events where auction_id = '${id}';`,
      ),
    ).toBe("0");
  });

  it("records a provider-settled completion and a reversal with no duplicate events", async () => {
    const id = await lot();
    await offer(id, buyerA, "buy_now", 7500000);
    try {
      await expect(
        sql(`update auction_private.orders set status = 'completed' where auction_id = '${id}';`),
      ).rejects.toThrow(/invalid_order_transition/);
      await expect(
        asBuyer(
          buyerA,
          `update auction_private.orders set status = 'completed' where auction_id = '${id}';`,
        ),
      ).rejects.toThrow(/permission denied/);

      await sql(`update auction_private.orders set status = 'paid', payment_source = 'provider' where auction_id = '${id}';
        update auction_private.orders set status = 'fulfillment' where auction_id = '${id}';
        update auction_private.orders set status = 'shipped' where auction_id = '${id}';
        update auction_private.orders set status = 'delivered' where auction_id = '${id}';`);
      await expect(
        sql(`update auction_private.orders set status = 'completed' where auction_id = '${id}';`),
      ).rejects.toThrow(/order_completion_requires_settlement/);
      await sql(`update auction_private.orders
        set status = 'completed', settled_at = now() where auction_id = '${id}';
        update auction_private.orders set status = 'completed' where auction_id = '${id}';
        update auction_private.orders set status = 'refunded' where auction_id = '${id}';
        update auction_private.orders set status = 'refunded' where auction_id = '${id}';`);
      expect(
        await sql(`select event_type || ':' || review_candidate::text
          from auction_private.order_lifecycle_events where auction_id = '${id}' order by event_id;`),
      ).toBe("completed:false\nreversed:false");
    } finally {
      await sql(`delete from auction_private.order_lifecycle_events where auction_id = '${id}';`);
    }
  });

  it("lets the seller and buyer move delivery, and an operator resolve a dispute", async () => {
    const id = await lot();
    await offer(id, buyerB, "bid", 4000000);
    await end(id);
    expect(await close(id)).toBe("sold");
    expect(
      await asBuyer(
        buyerB,
        `select public.simulate_winner_payment('${id}', '${randomUUID()}', false);`,
      ),
    ).toBe("paid");

    const advance = (actor, status, note = "") =>
      asBuyer(actor, `select public.record_order_delivery('${id}', '${status}', '${note}');`);
    const status = () =>
      sql(`select status from auction_private.orders where auction_id = '${id}';`);

    expect(await advance(buyerB, "shipped")).toBe("");
    expect(await advance(buyerA, "fulfillment")).toBe("");
    expect(await status()).toBe("paid");
    expect(
      await asBuyer(seller, `select unnest(public.read_order_delivery_actions('${id}'));`),
    ).toBe("fulfillment\ndisputed");

    expect(await advance(seller, "fulfillment")).toBe("fulfillment");
    expect(await advance(seller, "fulfillment", "Carrier delayed the pickup")).toBe("fulfillment");
    expect(await advance(seller, "shipped", "Handed to the carrier")).toBe("shipped");
    expect(await advance(buyerB, "delivered")).toBe("delivered");
    expect(await advance(buyerB, "disputed", "The parcel arrived damaged")).toBe("disputed");
    expect(await advance(seller, "delivered", "Please close this")).toBe("");

    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data || '{"mezatonline_role":"moderator"}' where id = '${buyerA}';`,
    );
    expect(await advance(buyerA, "delivered", "Photos confirm the replacement arrived")).toBe(
      "delivered",
    );
    await sql(
      `update auth.users set raw_app_meta_data = raw_app_meta_data - 'mezatonline_role' where id = '${buyerA}';`,
    );

    expect(await status()).toBe("delivered");
    expect(
      await asBuyer(
        seller,
        `select previous_status || '>' || next_status from public.read_order_delivery('${id}') order by event_id;`,
      ),
    ).toBe(
      [
        "paid>fulfillment",
        "fulfillment>fulfillment",
        "fulfillment>shipped",
        "shipped>delivered",
        "delivered>disputed",
        "disputed>delivered",
      ].join("\n"),
    );
    expect(
      await asBuyer(buyerA, `select next_status from public.read_order_delivery('${id}');`),
    ).toBe("");
  });

  it("lists each outbox mail once and keeps a failed attempt visible", async () => {
    const id = await lot();
    await offer(id, buyerA);
    await offer(id, buyerB, "bid", 4100000);
    expect((await offer(id, buyerB, "bid", 4200000)).kind).toBe("bid");
    await end(id);
    expect(await close(id)).toBe("sold");

    const pending = () =>
      sql(
        `select delivery_key from public.list_pending_auction_mail() where slug = '${id}' order by 1;`,
      );
    const keys = (await pending()).split("\n");
    expect(keys).toContain(`auction_won:${id}:${buyerB}`);
    expect(keys.filter((key) => key.startsWith("outbid:"))).toEqual([
      expect.stringMatching(new RegExp(`^outbid:[^:]+:${buyerA}$`)),
    ]);
    expect(keys.some((key) => key.startsWith("order_updated:"))).toBe(true);

    const outbid = keys.find((key) => key.startsWith("outbid:"));
    await sql(`select public.record_auction_mail_attempt(
      '${`auction_won:${id}:${buyerB}`}', '${buyerB}', 'auction_won', 'en',
      'You won the auction', 'Mantel', '/en/account/orders/${id}', 'sent', null);`);
    await sql(`select public.record_auction_mail_attempt(
      '${outbid}', '${buyerA}', 'outbid', 'tr',
      'Teklifiniz aşıldı', 'Mantel', '/tr/auctions/${id}', 'failed', 'mailbox unavailable');`);

    const after = (await pending()).split("\n");
    expect(after).not.toContain(`auction_won:${id}:${buyerB}`);
    expect(after).toContain(outbid);
    expect(
      await sql(
        `select attempts || ':' || last_error from auction_private.mail_deliveries where delivery_key = '${outbid}';`,
      ),
    ).toBe("1:mailbox unavailable");
  });
});
