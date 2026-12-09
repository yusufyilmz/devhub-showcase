import { randomUUID } from "node:crypto";

import { afterAll, beforeAll, describe, expect, it } from "vitest";

import { assertLocalTestDatabase, createLocalPostgres } from "./local-postgres.mjs";

const { asUser, close, sql } = createLocalPostgres();
const member = randomUUID();
const stranger = randomUUID();
const admin = randomUUID();

beforeAll(async () => {
  assertLocalTestDatabase();
  await sql(`insert into auth.users (id, email, email_confirmed_at, raw_app_meta_data) values
    ('${member}', '${member}@example.test', now(), '{"mezatonline_pilot": true}'),
    ('${stranger}', '${stranger}@example.test', now(), '{"mezatonline_pilot": true}'),
    ('${admin}', '${admin}@example.test', now(), '{"mezatonline_pilot": true, "mezatonline_role": "admin"}');`);
});

afterAll(async () => {
  await sql(`delete from auth.users where id in ('${member}', '${stranger}', '${admin}');`);
  await close();
});

describe("privacy requests", () => {
  it("traces one member request through review without exposing it to another member", async () => {
    const created = await asUser(
      member,
      "select public.submit_privacy_request('access', 'Export my account');",
    );
    expect(created).toMatch(/^[0-9a-f-]{36}$/);
    expect(
      await asUser(stranger, "select request_id from public.read_my_privacy_requests();"),
    ).toBe("");
    expect(
      await asUser(member, "select kind || ':' || status from public.read_my_privacy_requests();"),
    ).toBe("access:received");
    expect(
      await asUser(
        stranger,
        `select public.advance_privacy_request('${created}', 'identity_checked', 'no');`,
      ),
    ).toBe("");
    expect(
      await asUser(
        admin,
        `select public.advance_privacy_request('${created}', 'identity_checked', 'Signed-in member');`,
      ),
    ).toBe("identity_checked");
    expect(
      await asUser(
        admin,
        `select public.advance_privacy_request('${created}', 'fulfilled', 'Export recorded');`,
      ),
    ).toBe("fulfilled");
    expect(
      await asUser(
        admin,
        `select next_status from public.read_privacy_request_queue() where request_id = '${created}' order by event_id;`,
      ),
    ).toBe("received\nidentity_checked\nfulfilled");
    expect(await asUser(member, "select status from public.read_my_privacy_requests();")).toBe(
      "fulfilled",
    );
  });
});
