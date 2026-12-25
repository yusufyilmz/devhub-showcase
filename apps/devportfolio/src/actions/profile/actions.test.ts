import { afterEach, describe, expect, it, vi } from "vitest";

import { readPublicProfileByUsername } from "@internal/lib/services/profile";
import { createEmptyProfile, projectPublicProfile } from "@internal/types";

import { ownerDraft } from "@/lib/editor/owner-draft";

import { changePublication, loadPublication, saveDraft } from "./actions";

vi.mock(
  import("@/env"),
  () =>
    ({
      env: {
        MYDEVPORTFOLIO_ORIGIN: "https://author.example.test",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fixture",
        NEXT_PUBLIC_SUPABASE_URL: "https://identity.example.test",
      },
      portfolioAccessConfiguration: vi.fn(),
    }) as any,
);

const user = { email: "alex@example.test", email_confirmed_at: "2026-12-01", id: "alex" };
let cookieName = "mydevportfolio-auth-token";
const session = {
  access_token: "fixture-owner",
  expires_at: Math.floor(Date.now() / 1000) + 3600,
  refresh_token: "fixture-refresh",
  token_type: "bearer",
  user,
};
vi.mock(
  import("next/headers"),
  () =>
    ({
      cookies: async () => ({
        getAll: () => [
          {
            name: cookieName,
            value: `base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`,
          },
        ],
      }),
      headers: async () =>
        new Headers({ host: "author.example.test", origin: "https://author.example.test" }),
    }) as any,
);

// Exercise the real session, PostgREST client, profile services and public reader.
// Only the provider transport is simulated. SQL, RLS and the worker need a local stack.
function transport() {
  const draft = {
    document: createEmptyProfile(user),
    id: crypto.randomUUID(),
    is_public: false,
    revision: 1,
    updated_at: "2026-12-01",
    username: "alex-demo",
  };
  draft.document.templateChosen = true;
  const publications = new Map<string, typeof draft>();
  function publish(body: RequestInit["body"]) {
    const request = JSON.parse(String(body));
    if (request.profile_id !== draft.id || request.expected_revision !== draft.revision)
      return Response.json({ code: "40001" }, { status: 409 });
    draft.is_public = request.publish;
    publications.clear();
    if (request.publish) {
      publications.set("/rest/v1/portfolio_publications", {
        ...draft,
        document: projectPublicProfile(draft.document, "website"),
      });
      publications.set("/rest/v1/portfolio_public_cvs", {
        ...draft,
        document: projectPublicProfile(draft.document, "cv"),
      });
    }
    return Response.json(draft.revision);
  }
  function profileRequest(query: URLSearchParams, init?: RequestInit) {
    if (init?.method === "PATCH") {
      if (query.get("id") !== `eq.${draft.id}` || query.get("revision") !== `eq.${draft.revision}`)
        return Response.json(null);
      Object.assign(draft, JSON.parse(String(init.body)));
    }
    return Response.json(draft);
  }
  return async (input: RequestInfo | URL, init?: RequestInit) => {
    const { pathname, searchParams } = new URL(String(input));
    const owner = new Headers(init?.headers).get("authorization") === "Bearer fixture-owner";
    if (
      pathname === "/rest/v1/portfolio_publications" ||
      pathname === "/rest/v1/portfolio_public_cvs"
    ) {
      const snapshot = publications.get(pathname);
      const matches = searchParams.get("username") === `eq.${snapshot?.username}`;
      return Response.json(matches || owner ? (snapshot ?? null) : null);
    }
    if (!owner) return Response.json({ message: "Unauthorized" }, { status: 403 });
    if (pathname === "/auth/v1/user") return Response.json(user);
    if (pathname === "/rest/v1/portfolio_profiles") return profileRequest(searchParams, init);
    if (pathname === "/rest/v1/rpc/set_portfolio_publication") return publish(init?.body);
    throw new Error("Unexpected fixture request");
  };
}

describe("authoring against Studio's existing public snapshot reader", () => {
  afterEach(() => {
    cookieName = "mydevportfolio-auth-token";
    vi.unstubAllEnvs();
    vi.unstubAllGlobals();
  });

  it("cannot use a Studio session cookie to mutate the authoring workspace", async () => {
    cookieName = "sb-identity-auth-token";
    const fetcher = vi.fn(transport());
    vi.stubGlobal("fetch", fetcher);
    expect(
      await saveDraft({
        id: "unrelated",
        profile: createEmptyProfile(user),
        revision: 1,
        username: "alex-demo",
      }),
    ).toMatchObject({ code: "forbidden", ok: false });
    expect(fetcher).not.toHaveBeenCalled();
  });

  it("keeps revisions private until publish and preserves the draft through withdrawal", async () => {
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_URL", "https://identity.example.test");
    vi.stubEnv("NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY", "fixture");
    vi.stubGlobal("fetch", transport());

    const { initial } = await ownerDraft("alex-demo");
    const { id, username } = initial;
    const visitor = () =>
      Promise.all([
        readPublicProfileByUsername(username),
        readPublicProfileByUsername(username, "cv"),
      ]);
    const profile = {
      ...initial.profile,
      cvFields: { phone: false },
      cvUrl: "https://private.example.test/file",
      phone: "12345",
      title: "First release",
      websiteFields: { email: false },
    };
    const first = { id, profile, revision: 1, username };
    expect(await saveDraft(first)).toMatchObject({ ok: true, snapshot: { revision: 2 } });
    expect(await visitor()).toEqual([null, null]);
    expect(await changePublication(id, { publish: true, revision: 2 })).toMatchObject({ ok: true });
    const live = await visitor();
    expect(live).toMatchObject([
      { profile: { email: "", phone: "12345", title: "First release" }, revision: 2 },
      { profile: { email: user.email, phone: "", title: "First release" }, revision: 2 },
    ]);
    expect(JSON.stringify(live)).not.toContain("private.example.test");
    const next = { ...first, profile: { ...profile, title: "Second release" }, revision: 2 };
    expect(await saveDraft(next)).toMatchObject({ ok: true, snapshot: { revision: 3 } });
    expect(await saveDraft(next)).toMatchObject({ code: "stale", ok: false });
    expect(await changePublication(id, { publish: true, revision: 2 })).toMatchObject({
      ok: false,
    });
    expect(await loadPublication(id)).toMatchObject({
      currentRevision: 3,
      ok: true,
      published: { revision: 2 },
    });
    expect(await visitor()).toEqual(live);
    expect(await changePublication(id, { publish: true, revision: 3 })).toMatchObject({ ok: true });
    expect(await visitor()).toMatchObject([
      { profile: { title: "Second release" }, revision: 3 },
      { profile: { title: "Second release" }, revision: 3 },
    ]);
    expect(await changePublication(id, { publish: false, revision: 3 })).toMatchObject({
      ok: true,
    });
    expect(await visitor()).toEqual([null, null]);
    expect((await ownerDraft(username)).initial).toMatchObject({
      id,
      profile: { title: "Second release" },
      revision: 3,
    });
  });
});
