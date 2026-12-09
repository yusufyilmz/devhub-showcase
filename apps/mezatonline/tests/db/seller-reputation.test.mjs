import { randomUUID } from "node:crypto";

import { afterAll, describe, expect, it } from "vitest";

import { createLocalPostgres } from "./local-postgres.mjs";

const { sql, asUser, close } = createLocalPostgres();
const seller = randomUUID();
const buyer = randomUUID();
const other = randomUUID();
const item = randomUUID();
const username = `trust_${seller.slice(0, 8)}`;
const ids = Array.from({ length: 21 }, () => randomUUID());
const review = (id, stars, note = "Accurate description") =>
  `select public.save_seller_review('${id}', ${stars}, '${note}');`;
const orderStatus = (id, status) =>
  `update auction_private.orders set status = '${status}' where auction_id = '${id}';`;
const summarySql = `select completed_sales || ':' || review_count || ':' || verified
  from public.read_seller_reputation('${username}');`;

afterAll(async () => {
  await close();
});

describe("seller reputation", () => {
  it("counts purchases, enforces buyer ownership and re-evaluates after edits and reversal", async () => {
    const accounts = [seller, buyer, other].map((id) => `'${id}'`).join(",");
    const submissions = [
      { category: "phones", item: randomUUID(), request: randomUUID() },
      { category: "phones", item: randomUUID(), request: randomUUID() },
      { category: "cultural-property", item: randomUUID(), request: randomUUID() },
      { category: "phones", item: randomUUID(), request: randomUUID() },
    ];
    const submit = ({ item, request }) =>
      asUser(
        seller,
        `select public.save_auction_submission(
      '${item}', '${request}', jsonb_build_object(
        'starts',to_char((now() at time zone 'Europe/Istanbul') + interval '2 days','YYYY-MM-DD"T"HH24:MI'),
        'ends',to_char((now() at time zone 'Europe/Istanbul') + interval '3 days','YYYY-MM-DD"T"HH24:MI'),
        'opening',100,'increment',10),true);`,
      );
    const route = ({ request }) =>
      sql(`select moderation_route || ':' || status
      from auction_private.auction_submissions where id = '${request}';`);
    const fixtures = ids
      .map(
        (id) => `('${id}','${id}','Example lot','${seller}','${item}',
      now()-interval '2 hours', now()-interval '1 hour',100,10)`,
      )
      .join(",");
    await sql(`insert into auth.users(id,email,email_confirmed_at)
      select id, id::text || '@example.test', now() from unnest(array[${accounts}]::uuid[]) as id;
      update public.profiles set username = '${username}' where user_id = '${seller}';
      update public.personal_stores set is_public = true where user_id = '${seller}';
      insert into public.seller_applications (applicant_id,seller_type,display_name,city,status)
        values ('${seller}','individual','Verified fixture','Istanbul','verified');
      insert into public.catalog_items (id,seller_id,title,category,status)
        values ('${item}','${seller}','Example item','phones','approved');
      insert into auction_private.auctions
        (id,slug,title,seller_id,catalog_item_id,starts_at,ends_at,opening_kurus,increment_kurus)
        values ${fixtures};
      insert into auction_private.orders(auction_id,buyer_id,amount_kurus,reason,created_at)
        select id,'${buyer}',100,'bid',now() from auction_private.auctions where seller_id = '${seller}';`);
    const finalize = (orders) =>
      sql(`update auction_private.orders
      set status = 'paid', payment_source = 'provider' where auction_id = any(array[${orders.map((id) => `'${id}'`)}]::uuid[]);
      ${["fulfillment", "shipped", "delivered", "completed"]
        .map(
          (status) =>
            `update auction_private.orders set status = '${status}'${status === "completed" ? ", settled_at = now()" : ""}
          where auction_id = any(array[${orders.map((id) => `'${id}'`)}]::uuid[]);`,
        )
        .join("\n")}`);
    try {
      expect(await asUser(buyer, review(ids[0], 5))).toBe("f");
      await finalize(ids.slice(0, 19));
      expect(await asUser(other, review(ids[0], 5))).toBe("f");
      expect(await asUser(seller, review(ids[0], 5))).toBe("f");
      expect(await asUser(buyer, review(ids[0], 6))).toBe("f");
      for (const id of ids.slice(0, 9)) expect(await asUser(buyer, review(id, 5))).toBe("t");
      expect(await asUser(buyer, review(ids[9], 1))).toBe("t");
      expect(await sql(summarySql)).toBe("19:10:false");
      await finalize(ids.slice(19, 20));
      expect(await sql(summarySql)).toBe("20:10:true");
      expect(await asUser(buyer, review(ids[0], 4))).toBe("t");
      expect(await asUser(buyer, review(ids[1], 4))).toBe("t");
      expect(await sql(summarySql)).toBe("20:10:false");
      expect(await asUser(buyer, review(ids[1], 5))).toBe("t");
      expect(await sql(summarySql)).toBe("20:10:true");
      expect(await asUser(buyer, review(ids[1], 5))).toBe("t");

      await sql(`insert into public.catalog_items (id,seller_id,title,category,status) values
        ${submissions.map((entry) => `('${entry.item}','${seller}','Screening fixture','${entry.category}','approved')`).join(",")};
        insert into auction_private.auction_seller_clearances values
        ('${seller}','seller-fixture',true,true,true,true,now()+interval '1 day');
        insert into auction_private.auction_item_clearances (
          item_id,evidence_ref,screened_item,listing_policy_cleared,legal_cleared,fraud_cleared,expires_at
        )
        select id,'item-fixture',auction_private.auction_item_screening_snapshot(item),true,true,true,now()+interval '1 day'
        from public.catalog_items as item where id in (${submissions
          .slice(1)
          .map((entry) => `'${entry.item}'`)
          .join(",")});`);
      expect(await submit(submissions[0])).toBe("t");
      expect(await route(submissions[0])).toBe("manual:pending_review");
      expect(await Promise.all([submit(submissions[1]), submit(submissions[1])])).toEqual([
        "t",
        "t",
      ]);
      expect(await route(submissions[1])).toBe("trusted_auto:approved");
      expect(
        await sql(`select count(*) from auction_private.auction_submission_events
        where submission_id = '${submissions[1].request}' and authorization_snapshot->>'route' = 'trusted_auto';`),
      ).toBe("1");
      expect(await submit(submissions[2])).toBe("t");
      expect(await route(submissions[2])).toBe("flagged_review:pending_review");
      expect(
        await asUser(
          other,
          `select public.set_seller_reputation_hold('${seller}',true,'Policy hold');`,
        ),
      ).toBe("f");
      await sql(
        `update auth.users set raw_app_meta_data = '{"mezatonline_role":"admin"}' where id = '${other}';`,
      );
      expect(
        await asUser(
          other,
          `select public.set_seller_reputation_hold('${seller}',true,'Policy hold');`,
        ),
      ).toBe("t");
      expect(await sql(summarySql)).toBe("20:10:false");
      expect(await submit(submissions[3])).toBe("t");
      expect(await route(submissions[3])).toBe("manual:pending_review");
      expect(
        await asUser(
          other,
          `select public.set_seller_reputation_hold('${seller}',false,'Resolved');`,
        ),
      ).toBe("t");
      expect(await sql(summarySql)).toBe("20:10:true");

      const moderate = (operation) =>
        `select public.moderate_marketplace_trust('${ids[0]}','${operation}','Reviewed evidence');`;
      expect(await asUser(other, moderate("hide_review"))).toBe("t");
      expect(await sql(summarySql)).toBe("20:9:false");
      expect(await asUser(buyer, review(ids[0], 5))).toBe("f");
      expect(await asUser(other, moderate("restore_review"))).toBe("t");
      expect(await sql(summarySql)).toBe("20:10:true");
      expect(await asUser(other, moderate("exclude_sale"))).toBe("t");
      expect(await sql(summarySql)).toBe("19:9:false");
      expect(await asUser(other, moderate("restore_sale"))).toBe("t");
      expect(await sql(summarySql)).toBe("20:10:true");

      const publicReviews = JSON.parse(
        await sql(`set role anon; select reviews
        from public.read_seller_reputation('${username}');`),
      );
      expect(publicReviews).toHaveLength(10);
      expect(JSON.stringify(publicReviews)).not.toContain(buyer);
      await expect(asUser(buyer, "select * from auction_private.seller_reviews;")).rejects.toThrow(
        /permission denied/,
      );
      await sql(orderStatus(ids[0], "refunded"));
      expect(await sql(summarySql)).toBe("19:9:false");
      expect(await asUser(buyer, review(ids[0], 5))).toBe("f");
    } finally {
      await sql(`delete from auction_private.seller_review_events where actor_id in ('${buyer}','${other}');
        delete from auction_private.sale_eligibility_events where actor_id = '${other}';
        delete from auction_private.seller_reviews where seller_id = '${seller}';
        delete from auction_private.seller_reputation_decisions where user_id = '${seller}';
        delete from auction_private.order_lifecycle_events where seller_id = '${seller}';
        delete from auction_private.auctions where seller_id = '${seller}';
        delete from auction_private.auction_submissions where seller_id = '${seller}';
        delete from auth.users where id in (${accounts});`);
    }
  });
});
