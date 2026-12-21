import { type BrowserContext, test as base, expect } from "@playwright/test";

// These addresses belong to the isolated Playwright processes. Never take a
// database URL or an authentication cookie from the developer's environment.
export const fixtureUrl = "http://127.0.0.1:3101";
export const portfolioUrl = "http://127.0.0.1:3102";
export const studioUrl = "http://localhost:3100";

type EmptyAccount = "handle" | "manager" | "studio-creation";
type Template = EmptyAccount | "publication" | "protected" | "chat" | "starter";
type Account = { ownerId: string; email: string };
export type ProfileOwner = Account & { profileId: string; username: string };
type Owner<T extends Template> = T extends EmptyAccount
  ? Account & { profileId: null; username: null }
  : ProfileOwner;
type Seed = <T extends Template>(
  template: T,
  options?: { document?: Record<string, unknown>; email?: string; username?: string },
) => Promise<Owner<T>>;

export const test = base.extend<{ seedOwner: Seed }>({
  seedOwner: async ({ request }, use) => {
    const accounts: Account[] = [];
    await use(async (template, options) => {
      const result = await request.post(`${fixtureUrl}/__test/owners`, {
        data: { template, ...options },
      });
      await expect(result).toBeOK();
      const account = await result.json();
      accounts.push(account);
      return account;
    });
    for (const { ownerId } of accounts) {
      await expect(await request.delete(`${fixtureUrl}/__test/owners/${ownerId}`)).toBeOK();
    }
  },
});

const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");

// The local fixture understands this synthetic session. It cannot authorize
// requests against a real Supabase project.
export function fixtureToken(owner: Account, exp = Math.floor(Date.now() / 1000) + 3600) {
  return [
    encode({ alg: "HS256", typ: "JWT" }),
    encode({ aud: "authenticated", exp, sub: owner.ownerId }),
    encode("fixture-only"),
  ].join(".");
}

export async function signInAs(
  context: BrowserContext,
  owner: Account,
  url: typeof studioUrl | typeof portfolioUrl = portfolioUrl,
) {
  const expiry = Math.floor(Date.now() / 1000) + 3600;
  const session = {
    access_token: fixtureToken(owner, expiry),
    expires_at: expiry,
    expires_in: 3600,
    refresh_token: "fixture-refresh",
    token_type: "bearer",
    user: { email: owner.email, id: owner.ownerId },
  };
  await context.addCookies([
    {
      name: url === studioUrl ? "sb-127-auth-token" : "mydevportfolio-auth-token",
      sameSite: "Lax",
      url,
      value: `base64-${encode(session)}`,
    },
  ]);
}

export { expect };
