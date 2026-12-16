import { type APIRequestContext, type BrowserContext, test as base } from "@playwright/test";

// The fake Supabase started by `uitests/e2e/fixture-server.mjs`.
export const fixtureServerUrl = "http://127.0.0.1:3101";
const studioUrl = "http://localhost:3100";

// Template names accepted by `POST /__test/owners`. Keep in sync with
// `ownerTemplates` in `fixture-server.mjs`.
export type OwnerTemplate =
  | "ai"
  | "assistant-tools"
  | "billing"
  | "chat"
  | "cv-importer"
  | "custom"
  | "google"
  | "guidance"
  | "handle"
  | "language"
  | "library"
  | "manager"
  | "media"
  | "pageforge"
  | "preview"
  | "protected"
  | "publication"
  | "recipient"
  | "schedule"
  | "starter"
  | "studio-creation"
  | "workflow"
  | "workspace";

// Templates that are an account only, with no portfolio profile row.
export type AccountTemplate =
  | "handle"
  | "language"
  | "manager"
  | "pageforge"
  | "recipient"
  | "studio-creation";
export type ProfileTemplate = Exclude<OwnerTemplate, AccountTemplate>;

export type SeededOwner = {
  email: string;
  ownerId: string;
  // Null for account-only templates (see `AccountTemplate`).
  profileId: string | null;
  template: OwnerTemplate;
  username: string | null;
};
export type SeededProfileOwner = SeededOwner & { profileId: string; username: string };
type Seeded<T extends OwnerTemplate> = T extends ProfileTemplate ? SeededProfileOwner : SeededOwner;

export type SeedOptions = {
  // Overrides the template's document fields (shallow merge).
  document?: Record<string, unknown>;
  email?: string;
  // Signs the test's own `context` in as this owner. Default `true`.
  signIn?: boolean;
  username?: string;
};

export async function seedFixtureOwner<T extends OwnerTemplate>(
  request: APIRequestContext,
  template: T,
  { document, email, username }: Omit<SeedOptions, "signIn"> = {},
): Promise<Seeded<T>> {
  const response = await request.post(`${fixtureServerUrl}/__test/owners`, {
    data: { document, email, template, username },
  });
  if (!response.ok()) throw new Error(`Seeding ${template} failed: ${await response.text()}`);
  return response.json();
}

const encode = (value: unknown) => Buffer.from(JSON.stringify(value)).toString("base64url");

export function fixtureToken(owner: Pick<SeededOwner, "ownerId">, exp: number) {
  return [
    encode({ alg: "HS256", typ: "JWT" }),
    encode({ aud: "authenticated", exp, sub: owner.ownerId }),
    Buffer.from("fixture-only-signature").toString("base64url"),
  ].join(".");
}

export async function readFixtureProfile(request: APIRequestContext, owner: SeededProfileOwner) {
  const token = fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600);
  const response = await request.get(
    `${fixtureServerUrl}/rest/v1/portfolio_profiles?id=eq.${owner.profileId}`,
    {
      headers: { authorization: `Bearer ${token}` },
    },
  );
  if (!response.ok()) throw new Error("Could not read the fixture profile");
  return response.json();
}

// The one place that builds the fake Supabase session cookie. The fixture
// server trusts the JWT `sub` and never checks the signature.
export async function signInAs(
  context: BrowserContext,
  owner: Pick<SeededOwner, "email" | "ownerId">,
) {
  const exp = Math.floor(Date.now() / 1000) + 3600;
  const accessToken = fixtureToken(owner, exp);
  const session = {
    access_token: accessToken,
    expires_at: exp,
    expires_in: 3600,
    refresh_token: "fixture-refresh",
    token_type: "bearer",
    user: { email: owner.email, id: owner.ownerId },
  };
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: studioUrl,
      value: `base64-${encode(session)}`,
    },
  ]);
}

// Moves the pending publication schedules of a seeded profile to the past, so
// the next scheduler run executes them.
export async function makeSchedulesDue(request: APIRequestContext, owner: SeededProfileOwner) {
  await request.post(`${fixtureServerUrl}/__test/schedules/due/${owner.profileId}`);
}

type OwnerFixtures = {
  // Seeds a fresh copy of a fixture account for this test and, unless
  // `signIn: false`, signs the test's `context` in as it. Every test and every
  // retry gets new IDs and a new username, and the account is deleted after the
  // test, so tests never share mutable fixture data.
  seedOwner: <T extends OwnerTemplate>(template: T, options?: SeedOptions) => Promise<Seeded<T>>;
};

export const test = base.extend<OwnerFixtures>({
  seedOwner: async ({ context, playwright }, use) => {
    const request = await playwright.request.newContext();
    const seeded: SeededOwner[] = [];
    await use(async (template, { signIn = true, ...options }: SeedOptions = {}) => {
      const owner = await seedFixtureOwner(request, template, options);
      seeded.push(owner);
      if (signIn) await signInAs(context, owner);
      return owner;
    });
    for (const owner of seeded)
      await request.delete(`${fixtureServerUrl}/__test/owners/${owner.ownerId}`);
    await request.dispose();
  },
});

export { expect } from "@playwright/test";
