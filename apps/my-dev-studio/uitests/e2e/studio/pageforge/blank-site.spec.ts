import { randomUUID } from "node:crypto";

import { type BrowserContext, expect, test } from "@playwright/test";

import { test as fixtureTest, signInAs } from "../../support/fixture-owners";

async function signIn(context: BrowserContext, id: string) {
  const expires_at = Math.floor(Date.now() / 1000) + 3600;
  const token = `fixture.${Buffer.from(JSON.stringify({ exp: expires_at, sub: id })).toString("base64url")}.signature`;
  const session = {
    access_token: token,
    expires_at,
    expires_in: 3600,
    refresh_token: "fixture-refresh",
    token_type: "bearer",
    user: { email: "pageforge-fixture@example.test", id },
  };
  await context.addCookies([
    {
      name: "sb-127-auth-token",
      sameSite: "Lax",
      url: "http://localhost:3100",
      value: `base64-${Buffer.from(JSON.stringify(session)).toString("base64url")}`,
    },
  ]);
}

test("Studio opens a private first page before a public handle is claimed", async ({
  page,
  context,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  await signIn(context, `45454545-4545-4545-8545-45454545454${mobile ? "1" : "0"}`);
  await page.goto("/studio");
  await expect(page.getByRole("heading", { name: "Your sites" })).toBeVisible();
  await page.getByRole("link", { name: "Create a site" }).click();
  await page.getByRole("textbox", { name: "Page title" }).fill("Studio fixture");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/);
  const site = page.url().replace(/\/pages\/[^/]+$/, "");
  await page.goto(site);
  await expect(page.getByText("Private draft", { exact: true })).toBeVisible();
  await page.getByRole("link", { exact: true, name: "Create page" }).click();
  await page.getByRole("textbox", { name: "Page title" }).fill("About");
  await page.getByRole("button", { name: "Create page" }).click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+\/pages\/[a-f0-9-]+$/);
});

test("a blank site publishes two isolated pages and withdraws both public routes", async ({
  page,
  context,
  browser,
}, info) => {
  const mobile = info.project.name.startsWith("mobile");
  const owner = `65656565-6565-4565-8565-65656565656${mobile ? "1" : "0"}`;
  const other = `33333333-3333-4333-8333-33333333333${mobile ? "1" : "0"}`;
  const handle = `fixture-${randomUUID().slice(0, 8)}`;
  await signIn(context, owner);
  const visitor = await browser.newContext({ baseURL: "http://localhost:3100" });
  const foreign = await browser.newContext({ baseURL: "http://localhost:3100" });
  try {
    await signIn(foreign, other);
    await page.goto("/studio/sites");
    await page.getByLabel("Site name").fill("Fixture Studio");
    await page.getByLabel("Site handle").fill(handle);
    await page.getByRole("button", { exact: true, name: "Create site" }).click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
    const site = page.url();
    await page.getByRole("textbox", { name: "Page name" }).fill("Home");
    await page.getByRole("textbox", { name: "Page slug" }).fill("home");
    await page.getByRole("button", { name: "Create page" }).click();
    await page.getByRole("combobox", { name: "Section type" }).selectOption("hero");
    await page.getByRole("button", { name: "Add section" }).click();
    await expect(page.getByRole("button", { exact: true, name: "Hero" })).toBeFocused();
    await page.getByRole("textbox", { name: "Heading" }).fill("Original hero");
    await page.getByRole("button", { name: "Apply section changes" }).click();

    await page.getByRole("button", { name: "Phone" }).click();
    await expect(page.getByRole("button", { name: "Phone" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await page.getByRole("button", { name: "Save page" }).click();
    await expect(page.getByRole("status")).toContainText("All changes saved");
    const homeEditor = page.url();
    const preview = await page
      .getByRole("link", { name: "Open saved preview" })
      .getAttribute("href");
    if (!preview) throw new Error("The owner preview link is missing");
    await page.reload();
    await expect(page.getByRole("heading", { name: "Original hero" })).toBeVisible();
    expect((await foreign.request.get(preview)).status()).toBe(404);

    await page.goto(site);
    await page.getByRole("textbox", { name: "Page name" }).fill("About");
    await page.getByRole("textbox", { name: "Page slug" }).fill("about");
    await page.getByRole("button", { name: "Create page" }).click();
    await page.getByText("Split", { exact: true }).click();
    await expect(page.getByRole("radio", { name: "Split" })).toBeChecked();
    await page.getByRole("button", { name: "Add section" }).click();
    await page.getByLabel("Region for Text").selectOption("aside");
    await page.getByRole("button", { name: "Save page" }).click();
    await expect(page.getByRole("status")).toContainText("All changes saved");
    await page.goto(site);
    await page.getByRole("link", { name: "Review publication" }).click();
    await page.getByRole("button", { name: "Publish reviewed draft" }).click();
    await expect(page.getByRole("status")).toContainText("is live");
    const guest = await visitor.newPage();
    await guest.goto(`/${handle}`);
    await expect(guest.getByRole("heading", { name: "Original hero" })).toBeVisible();
    await guest.goto(`/${handle}/about`);
    await expect(guest.getByRole("complementary", { name: "Related content" })).toBeVisible();

    const stale = await context.newPage();
    await stale.goto(homeEditor);
    await page.goto(homeEditor);
    await page.getByRole("textbox", { name: "Heading" }).fill("Private replacement");
    await page.getByRole("button", { name: "Apply section changes" }).click();
    await page.getByRole("button", { name: "Save page" }).click();
    await expect(page.getByRole("status")).toContainText("All changes saved");
    await stale.getByRole("textbox", { name: "Heading" }).fill("Stale editor text");
    await stale.getByRole("button", { name: "Apply section changes" }).click();
    await stale.getByRole("button", { name: "Save page" }).click();
    await expect(stale.getByRole("status")).toContainText("A newer revision");
    await expect(stale.getByRole("textbox", { name: "Heading" })).toHaveValue("Stale editor text");
    await stale.close();

    await guest.goto(`/${handle}`);
    await expect(guest.getByRole("heading", { name: "Original hero" })).toBeVisible();
    await expect(guest.getByText("Private replacement")).toHaveCount(0);
    await page.goto(`${site}/release`);
    await page.getByRole("button", { name: "Withdraw live site" }).click();
    await expect(page.getByRole("status")).toContainText("withdrawn");
    expect((await visitor.request.get(`/${handle}`)).status()).toBe(404);
    expect((await visitor.request.get(`/${handle}/about`)).status()).toBe(404);
    expect((await visitor.request.get("/yusufyilmz")).status()).toBe(200);
    expect((await visitor.request.get("/yusufyilmz/cv.pdf")).status()).toBe(200);
  } finally {
    await visitor.close();
    await foreign.close();
  }
});

const pilots = [
  { account: "62626262-6262-4262-8262-62626262626", heading: "Alex Rivera", key: "portfolio" },
  { account: "83838383-8383-4383-8383-83838383838", heading: "Fieldwork", key: "product-launch" },
  {
    account: "87878787-8787-4787-8787-87878787878",
    heading: "Along the coast",
    key: "photo-gallery",
  },
  {
    account: "67676767-6767-4767-8767-67676767676",
    heading: "Olive & Ember",
    key: "restaurant-menu",
  },
];

const expansion = [
  {
    account: "f1000000-0000-4000-8000-00000000000",
    action: "Explore programs",
    heading: "Northline Training",
    key: "trainer",
    slug: "programs",
    state: "Availability to confirm",
    target: "Open sample consultation",
  },
  {
    account: "f2000000-0000-4000-8000-00000000000",
    action: "Browse the archive",
    heading: "Harbour City Supporters",
    key: "fan-page",
    slug: "archive",
    state: "No photos yet",
    target: "Open sample fan community",
  },
  {
    account: "f3000000-0000-4000-8000-00000000000",
    action: "Browse the collection",
    heading: "Cove Objects",
    key: "showroom",
    slug: "collections",
    state: "Oak tray · sold",
    target: "Open sample product inquiry",
  },
  {
    account: "f4000000-0000-4000-8000-00000000000",
    action: "View properties",
    heading: "Kıyı Emlak",
    key: "emlakci",
    slug: "listings",
    state: "No active viewings",
    target: "Open sample viewing request",
  },
  {
    account: "f5000000-0000-4000-8000-00000000000",
    action: "See services",
    heading: "Gather Studio",
    key: "service-event",
    slug: "services",
    state: "No dates listed",
    target: "Open sample availability inquiry",
  },
] as const;

// Every starter is validated in services/pageforge/block-templates.test.ts; the
// browser journey only needs one pilot and one expansion starter.
for (const starter of [...pilots.slice(0, 1), ...expansion.slice(0, 1)]) {
  test(`owner applies and publishes the ${starter.key} starter`, async ({
    page,
    context,
    browser,
  }, info) => {
    const mobile = info.project.name.startsWith("mobile");
    await signIn(context, `${starter.account}${mobile ? "1" : "0"}`);
    const handle = `pilot-${randomUUID().slice(0, 8)}`;
    await page.goto(`/studio/sites/templates?starter=${starter.key}`);
    await expect(page.getByRole("heading", { name: starter.heading })).toBeVisible();
    await page.getByLabel("Site name").fill("Pilot fixture");
    await page.getByLabel("Site handle").fill(handle);
    await page.getByRole("button", { name: "Create site from template" }).click();
    await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
    await page.getByRole("link", { name: "Review publication" }).click();
    await expect(page.getByText(/Unedited starter content/)).toBeVisible();
    await page.getByRole("button", { name: "Publish reviewed draft" }).click();
    await expect(page.getByRole("status")).toContainText("is live");
    const visitor = await browser.newContext({
      baseURL: "http://localhost:3100",
      viewport: page.viewportSize(),
    });
    try {
      const guest = await visitor.newPage();
      await guest.goto(`/${handle}`);
      await expect(guest.getByRole("heading", { name: starter.heading })).toBeVisible();
      if ("action" in starter) {
        const action = guest.getByRole("link", { name: starter.action });
        await action.focus();
        await guest.keyboard.press("Enter");
        await expect(guest).toHaveURL(new RegExp(`/${handle}/${starter.slug}$`));
        await expect(guest.getByRole("heading", { name: starter.state })).toBeVisible();
        await expect(guest.getByRole("link", { name: starter.target })).toHaveAttribute(
          "href",
          /^https:\/\/example\.com\//,
        );
      }
      if (starter.key === "restaurant-menu") {
        await guest.getByRole("link", { name: "View the menu" }).click();
        await expect(guest).toHaveURL(new RegExp(`/${handle}/menu$`));
        await expect(guest.getByText("€0.00")).toBeVisible();
        await expect(guest.getByText("Ask for price")).toBeVisible();
      }
    } finally {
      await visitor.close();
    }
  });
}

fixtureTest(
  "starter duplicate feedback keeps the configuration and accepts a corrected handle",
  async ({ page, browser, request, seedOwner }) => {
    const claimed = `starter-${randomUUID().slice(0, 8)}`;
    const other = await browser.newContext({ baseURL: "http://localhost:3100" });
    try {
      await signInAs(other, await seedOwner("pageforge", { signIn: false }));
      const existing = await other.newPage();
      await existing.goto("/studio/sites");
      await existing.getByLabel("Site name").fill("Existing fixture");
      await existing.getByLabel("Site handle").fill(claimed);
      await existing.getByRole("button", { exact: true, name: "Create site" }).click();
      await expect(existing).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);

      await seedOwner("pageforge");
      await page.goto("/studio/sites/templates?starter=studio-starter");
      await page.getByLabel("Site name").fill("Starter retry fixture");
      await page.getByLabel("Site handle").fill(claimed);
      await page.getByRole("checkbox", { exact: true, name: "Home" }).uncheck();
      await page.getByRole("combobox", { name: "Homepage" }).selectOption("about");
      await page.getByRole("button", { name: "Create site from template" }).click();
      await expect(
        page.getByRole("alert").filter({ hasText: "That site handle is already taken" }),
      ).toBeVisible();
      await expect(page).toHaveURL(/\/studio\/sites\/templates\?starter=studio-starter$/);
      await expect(page.getByLabel("Site name")).toHaveValue("Starter retry fixture");
      await expect(page.getByLabel("Site handle")).toHaveValue(claimed);
      await expect(page.getByRole("checkbox", { exact: true, name: "Home" })).not.toBeChecked();
      await expect(page.getByRole("checkbox", { exact: true, name: "About" })).toBeChecked();
      await expect(page.getByRole("combobox", { name: "Homepage" })).toHaveValue("about");
      await page.getByLabel("Site handle").fill(`${claimed}-retry`);
      await page.getByRole("button", { name: "Create site from template" }).click();
      await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
      await expect(page.getByRole("heading", { name: "Starter retry fixture" })).toBeVisible();

      await page.getByRole("link", { name: "App pages" }).click();
      await expect(page.getByRole("heading", { name: "App pages" })).toBeVisible();
      await expect(page.getByText("Coming soon", { exact: true })).toHaveCount(6);
      expect((await other.request.get(page.url())).status()).toBe(404);
      expect((await request.get(`/${claimed}-retry/about`)).status()).toBe(404);

      await page.goto("/studio/sites/templates?starter=studio-starter");
      await page.getByLabel("Site name").fill("Capacity retry fixture");
      await page.getByLabel("Site handle").fill(`${claimed}-capacity`);
      await page.getByRole("checkbox", { exact: true, name: "Home" }).uncheck();
      await page.getByRole("combobox", { name: "Homepage" }).selectOption("about");
      await page.getByRole("button", { name: "Create site from template" }).click();
      await expect(
        page.getByRole("alert").filter({ hasText: "Your plan limit has been reached" }),
      ).toBeVisible();
      await expect(page.getByLabel("Site name")).toHaveValue("Capacity retry fixture");
      await expect(page.getByLabel("Site handle")).toHaveValue(`${claimed}-capacity`);
      await expect(page.getByRole("checkbox", { exact: true, name: "Home" })).not.toBeChecked();
      await expect(page.getByRole("combobox", { name: "Homepage" })).toHaveValue("about");
    } finally {
      await other.close();
    }
  },
);
