import { afterEach, describe, expect, it, vi } from "vitest";

import { fixtureEnv } from "../fixture-env.mjs";
import { ownerHandoff } from "./owner-handoff";

const origin = fixtureEnv.MYDEVPORTFOLIO_ORIGIN;
const studioOnly = { studio: `${fixtureEnv.MYDEVSTUDIO_ORIGIN}/alex-demo/edit` };
const active = { enabled: true, origin };
const owner = { email_confirmed_at: "2026-01-01", id: "owner" };
const primary = { id: "primary", managed_by: null, owner_id: owner.id, username: "alex-demo" };
const session = {
  access_token: "fixture-only",
  expires_at: 4_102_444_800,
  refresh_token: "fixture-only",
};
const cookies = [
  {
    name: "sb-127-auth-token",
    value: `base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`,
  },
];

function transport(profile: unknown = primary, user: unknown = owner) {
  const probe = vi.fn<(url: string, options?: RequestInit) => Promise<Response>>(async () =>
    Response.redirect(`${origin}/login`, 307),
  );
  vi.stubGlobal("fetch", async (input: string | Request | URL, options?: RequestInit) => {
    const url = new URL(input instanceof Request ? input.url : input);
    if (url.origin === fixtureEnv.NEXT_PUBLIC_SUPABASE_URL) {
      if (url.pathname === "/auth/v1/user") return Response.json(user);
      if (
        url.pathname === "/rest/v1/portfolio_profiles" &&
        url.searchParams.get("owner_id") === "eq.owner"
      )
        return Response.json(profile);
    }
    return probe(url.href, options);
  });
  return probe;
}

describe("fixture-only Studio owner handoff", () => {
  afterEach(() => vi.unstubAllGlobals());

  it("defaults off and can be turned off again without losing Studio", async () => {
    const probe = transport();
    expect(await ownerHandoff(cookies)).toEqual(studioOnly);
    expect(await ownerHandoff(cookies, active)).toEqual({
      ...studioOnly,
      portfolio: `${origin}/start`,
    });
    expect(await ownerHandoff(cookies, { enabled: false, origin })).toEqual(studioOnly);
    expect(probe).toHaveBeenCalledTimes(1);
    expect(probe).toHaveBeenCalledWith(`${origin}/start`, {
      credentials: "omit",
      redirect: "manual",
      signal: expect.any(AbortSignal),
    });
  });

  it.each([
    undefined,
    "",
    "//other.test",
    `${origin}/start?next=/other`,
    `${origin}#secret`,
    "https://other.test",
  ])("never probes an unapproved or missing destination %s", async (configured) => {
    const probe = transport();
    expect(await ownerHandoff(cookies, { enabled: true, origin: configured })).toEqual(studioOnly);
    expect(probe).not.toHaveBeenCalled();
  });

  it("keeps Studio for an outage, failed health check or unexpected redirect", async () => {
    const probe = transport();
    probe
      .mockRejectedValueOnce(new Error("offline"))
      .mockResolvedValueOnce(new Response(null, { status: 503 }))
      .mockResolvedValueOnce(Response.redirect("https://other.test/login", 307));
    for (let attempt = 0; attempt < 3; attempt++)
      expect(await ownerHandoff(cookies, active)).toEqual(studioOnly);
  });

  it.each([
    [primary, { id: owner.id }],
    [null, owner],
    [{ ...primary, owner_id: "another-owner" }, owner],
    [{ ...primary, managed_by: owner.id, owner_id: null }, owner],
    [{ ...primary, username: "cv-285d616c-c2cf-454d-a73c-568b313b60ed" }, owner],
    [{ ...primary, username: "alex-demo?grant=anything" }, owner],
  ])("has no owner links without a confirmed primary owner, case %#", async (profile, user) => {
    const probe = transport(profile, user);
    expect(await ownerHandoff(cookies, active)).toBeNull();
    expect(probe).not.toHaveBeenCalled();
  });
});
