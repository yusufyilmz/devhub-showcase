import { randomUUID } from "node:crypto";

import { expect, test } from "@playwright/test";
import { playwrightTestSettings, requireTestSupabaseAdminKey } from "@shared/env/mezatonline-test";
import { createClient } from "@supabase/supabase-js";

import { chooseOption } from "./select-field.mjs";

test("a small-screen visitor sees only a published member storefront", async ({
  browser,
  page,
}) => {
  test.setTimeout(60_000);
  const key = requireTestSupabaseAdminKey();
  const { supabase } = playwrightTestSettings();
  const client = createClient(supabase, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await client.auth.admin.generateLink({
    email: `store-${randomUUID()}@example.test`,
    type: "invite",
  });
  if (error) throw new Error(`Local test invite failed: ${error.code}`);
  const userId = data.user.id;
  const username = `store_${userId.slice(0, 8)}`;
  const visitor = await browser.newPage({
    baseURL: test.info().project.use.baseURL,
    viewport: { height: 740, width: 360 },
  });
  try {
    await client
      .from("profiles")
      .update({ bio: "My public biography", username })
      .eq("user_id", userId)
      .throwOnError();
    await client
      .from("catalog_items")
      .insert([
        {
          category: "collectibles",
          seller_id: userId,
          status: "approved",
          title: "Public collection",
        },
        { category: "collectibles", seller_id: userId, status: "draft", title: "Hidden draft" },
      ])
      .throwOnError();

    expect((await visitor.goto(`/en/${username}`))?.status()).toBe(404);
    const query = new URLSearchParams({ token_hash: data.properties.hashed_token, type: "invite" });
    await page.goto(`/en/auth/callback?${query}`);
    await page.goto(`/en/${username}`);
    await expect(page.getByRole("status")).toHaveText("Your storefront is private.");
    await expect(page.getByRole("link", { name: "Edit storefront" })).toBeVisible();

    expect((await visitor.goto(`/en/${username}/edit`))?.status()).toBe(404);
    await page.getByRole("link", { name: "Edit storefront" }).click();
    await page.getByLabel("Biography").fill("Published biography");
    await chooseOption(page.getByRole("combobox", { name: "Theme" }), "dark");
    await chooseOption(page.getByLabel("Inventory layout"), "grid");
    await page.getByRole("button", { name: "Preview draft" }).click();
    await expect(page.getByRole("status")).toHaveText("Only you can see this preview.");
    await expect(page.getByText("Published biography")).toBeVisible();
    expect((await visitor.goto(`/en/${username}`))?.status()).toBe(404);
    await page.getByRole("link", { name: "Edit storefront" }).click();
    await page.getByRole("button", { name: "Publish storefront" }).click();
    await expect(page.getByRole("status")).toHaveText("Storefront published.");
    await page.getByLabel("Biography").fill("Unpublished edit");
    await page.getByRole("button", { name: "Save draft" }).click();
    await expect(page.getByRole("status")).toHaveText("Draft saved.");
    await visitor.goto(`/en/${username.toUpperCase()}`);
    await expect(visitor).toHaveURL(new RegExp(`/en/${username}$`));
    await expect(visitor.getByRole("heading", { level: 1, name: `@${username}` })).toBeVisible();
    await expect(visitor.getByText("Public collection")).toBeVisible();
    await expect(visitor.getByText("Published biography")).toBeVisible();
    await expect(visitor.getByText("Unpublished edit")).toHaveCount(0);
    await expect(visitor.locator("[data-store-appearance]")).toHaveAttribute(
      "data-store-appearance",
      "dark",
    );
    await expect(visitor.getByText("Hidden draft")).toHaveCount(0);
    await expect(visitor.getByRole("link", { name: "Edit storefront" })).toHaveCount(0);
    await visitor.getByRole("button", { name: "Open navigation" }).click();
    await visitor.getByRole("menuitem", { name: "Turkish" }).click();
    await expect(visitor).toHaveURL(new RegExp(`/tr/${username}$`));
    await expect(visitor.getByRole("heading", { name: "Ürünler" })).toBeVisible();
    expect(await visitor.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      360,
    );
  } finally {
    await visitor.close();
    const result = await client.auth.admin.deleteUser(userId);
    expect.soft(result.error?.code, "Local test user cleanup").toBeUndefined();
  }
});
