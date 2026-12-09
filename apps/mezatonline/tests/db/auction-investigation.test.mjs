import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { assertLocalTestDatabase, createLocalPostgres } from "./local-postgres.mjs";

const { asUser, close, sql } = createLocalPostgres();
const seller = randomUUID();
const bidder = randomUUID();
const reviewer = randomUUID();
const auction = randomUUID();

beforeAll(async () => {
  assertLocalTestDatabase();
  await sql(`insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data) values
    ('${seller}', '${seller}@example.test', now(), '{"mezatonline_pilot": true}'),
    ('${bidder}', '${bidder}@example.test', now(), '{"mezatonline_pilot": true}'),
    ('${reviewer}', '${reviewer}@example.test', now(), '{"mezatonline_pilot": true, "mezatonline_role": "moderator"}');
    insert into auction_private.auctions (
      id, slug, title, seller_id, published, starts_at, ends_at, opening_kurus, increment_kurus
    ) values (
      '${auction}', '${auction}', 'Investigation lot', '${seller}', true,
      now() - interval '1 hour', now() + interval '1 hour', 4000000, 100000
    );`);
});

afterAll(async () => {
  await sql(`delete from auction_private.auctions where id = '${auction}';
    delete from auction_private.offer_audit_events where actor_id in ('${seller}', '${bidder}', '${reviewer}');
    delete from auth.users where id in ('${seller}', '${bidder}', '${reviewer}');`);
  await close();
});

describe("auction investigation", () => {
  it("lets a reviewer reconstruct a self-bid attempt and record an escalation", async () => {
    const request = randomUUID();
    const accepted = JSON.parse(
      await asUser(
        bidder,
        `select public.place_auction_offer('${auction}', 'bid', 4000000, '${request}');`,
      ),
    );
    expect(accepted.kind).toBe("bid");
    const denied = JSON.parse(
      await asUser(
        seller,
        `select public.place_auction_offer('${auction}', 'bid', 4100000, '${randomUUID()}');`,
      ),
    );
    expect(denied.errorCode).toBe("seller_cannot_bid");

    expect(await asUser(bidder, `select public.read_auction_investigation('${auction}');`)).toBe(
      "",
    );
    expect(
      await asUser(
        bidder,
        `select public.record_auction_investigation('${auction}', 'escalated', 'Not allowed');`,
      ),
    ).toBe("");

    const report = JSON.parse(
      await asUser(reviewer, `select public.read_auction_investigation('${auction}');`),
    );
    expect(report.signals).toContain("self_bid_denied");
    expect(report.timeline).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ detail: "4000000", kind: "bid" }),
        expect.objectContaining({ detail: "seller_cannot_bid", kind: "audit" }),
      ]),
    );
    expect(
      await asUser(
        reviewer,
        `select public.record_auction_investigation('${auction}', 'escalated', 'Seller attempted a self-bid');`,
      ),
    ).toBe("escalated");
    const recorded = JSON.parse(
      await asUser(reviewer, `select public.read_auction_investigation('${auction}');`),
    );
    expect(recorded.cases).toEqual([
      expect.objectContaining({
        finding: "escalated",
        reason: "Seller attempted a self-bid",
      }),
    ]);
  });
});
