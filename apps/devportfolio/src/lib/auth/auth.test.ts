import { beforeEach, describe, expect, it, vi } from "vitest";

import { createClient } from "@supabase/supabase-js";

import { createEmptyProfile, type PortfolioProfile } from "@internal/types";
import type { Database } from "@internal/types/supabase";

import { GET as callback } from "@/app/auth/callback/route";
import StartPage from "@/app/start/page";

import { readWorkspaceSnapshot } from ".";
import { sessionClient } from "./session";

vi.mock(import("./session"), () => ({ sessionClient: vi.fn() }));
vi.mock(
  import("@/env"),
  () =>
    ({
      env: {
        MYDEVPORTFOLIO_ORIGIN: "https://author.example.test",
        NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "fixture",
        NEXT_PUBLIC_SUPABASE_URL: "https://identity.example.test",
      },
    }) as any,
);
vi.mock(
  import("next/headers"),
  () =>
    ({
      cookies: async () => ({ get: () => undefined }),
      headers: async () => new Headers({ host: "author.example.test" }),
    }) as any,
);
vi.mock(import("next/navigation"), () => ({
  redirect(path: string) {
    throw new Error(`redirect ${path}`);
  },
}));

type ProfileRow = {
  document: PortfolioProfile;
  id: string;
  is_public: boolean;
  owner_id: string;
  revision: number;
  username: string;
};

function account(id: string) {
  return { email: `${id}@example.test`, email_confirmed_at: "2026-01-01", id };
}

// Only replace provider I/O. The auth handlers, account provisioning, owner checks,
// Supabase query builder, profile reader and destination selection all run together.
function identityStore() {
  const returning = account("alex");
  const rows: ProfileRow[] = [
    {
      document: { ...createEmptyProfile(returning), name: "Alex Demo", templateChosen: true },
      id: "original",
      is_public: true,
      owner_id: returning.id,
      revision: 6,
      username: "alex-demo",
    },
  ];
  const client = createClient<Database>("https://identity.example.test", "fixture", {
    auth: { autoRefreshToken: false, persistSession: false },
    global: {
      fetch: async (url, init) => {
        const { pathname, searchParams } = new URL(String(url));
        if (pathname !== "/rest/v1/portfolio_profiles") throw new Error("Unexpected table");
        if (init?.method === "POST") {
          const data = JSON.parse(String(init.body));
          if (rows.some((row) => row.owner_id === data.owner_id)) {
            return Response.json({ code: "23505" }, { status: 409 });
          }
          rows.push({ is_public: false, revision: 1, username: `cv-${data.id}`, ...data });
          return new Response(null, { status: 201 });
        }
        const matches = rows.filter((row) =>
          (["owner_id", "id"] as const).every((key) => {
            const filter = searchParams.get(key);
            return !filter || filter === `eq.${row[key]}`;
          }),
        );
        return Response.json(matches);
      },
    },
  });
  const signedIn = vi.fn(async () => ({ data: { user: account("new") }, error: null }));
  Object.assign(client.auth, {
    exchangeCodeForSession: async () => ({ error: null }),
    getUser: signedIn,
  });
  vi.mocked(sessionClient).mockReturnValue(client);
  return { rows, signedIn };
}

async function resume() {
  const response = await callback(
    new Request("https://author.example.test/auth/callback?code=fixture"),
  );
  if (response.headers.get("location") !== "https://author.example.test/start")
    throw new Error("Callback did not resume the portfolio app");
  return StartPage({ searchParams: Promise.resolve({}) });
}

describe("verified account provisioning", () => {
  let store: ReturnType<typeof identityStore>;
  beforeEach(() => {
    store = identityStore();
  });

  it("creates one private draft for a new account and resumes it on retry", async () => {
    await expect(resume()).rejects.toThrow("redirect /setup");
    const first = await readWorkspaceSnapshot();
    expect(first).toMatchObject({
      isPublic: false,
      profile: { email: "new@example.test", templateChosen: false },
      revision: 1,
    });
    await expect(resume()).rejects.toThrow("redirect /setup");
    expect(await readWorkspaceSnapshot()).toEqual(first);
    expect(store.rows.filter((row) => row.owner_id === "new")).toHaveLength(1);
  });

  it("resolves simultaneous callbacks to one private draft", async () => {
    await Promise.all([
      expect(resume()).rejects.toThrow("redirect /setup"),
      expect(resume()).rejects.toThrow("redirect /setup"),
    ]);
    const owned = store.rows.filter((row) => row.owner_id === "new");
    expect(owned).toHaveLength(1);
    expect((await readWorkspaceSnapshot())?.id).toBe(owned[0]?.id);
  });

  it("opens an existing owner's saved draft without assigning a new handle", async () => {
    store.signedIn.mockResolvedValue({ data: { user: account("alex") }, error: null });
    await expect(resume()).rejects.toThrow("redirect /alex-demo/edit");
    expect(await readWorkspaceSnapshot()).toMatchObject({
      id: "original",
      profile: { name: "Alex Demo" },
      revision: 6,
      username: "alex-demo",
    });
    expect(store.rows).toHaveLength(1);
  });
});
