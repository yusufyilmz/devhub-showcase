import { randomUUID } from "node:crypto";
import { readFile } from "node:fs/promises";

import { expect, test } from "@playwright/test";
import { playwrightTestSettings, requireTestSupabaseAdminKey } from "@shared/env/mezatonline-test";
import { createClient } from "@supabase/supabase-js";

import { chooseOption } from "./select-field.mjs";

test("a member can create and edit a draft and manage private photos without a seller application", async ({
  browser,
  page,
}) => {
  test.setTimeout(60_000);
  const adminKey = requireTestSupabaseAdminKey();
  const { supabase } = playwrightTestSettings();
  const client = createClient(supabase, adminKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await client.auth.admin.generateLink({
    email: `catalog-${randomUUID()}@example.test`,
    type: "invite",
  });
  if (error) throw new Error(`Local test invite failed: ${error.code}`);
  const sellerId = data.user.id;
  const username = `catalog_${sellerId.slice(0, 8)}`;
  const visitor = await browser.newPage({ baseURL: test.info().project.use.baseURL });

  let itemId;
  try {
    const query = new URLSearchParams({ token_hash: data.properties.hashed_token, type: "invite" });
    await page.goto(`/en/auth/callback?${query}`);
    await page.goto("/en/account/items");
    await page.getByLabel("Item title").fill("Draft clock");
    await chooseOption(page.getByLabel("Category", { exact: true }), "antiques-and-collectibles");
    const subcategory = page.getByLabel("Subcategory", { exact: true });
    await subcategory.click();
    await expect(page.getByRole("listbox")).toBeVisible();
    await expect(
      page.getByRole("listbox").locator('[data-value="archaeological-material"]'),
    ).toHaveCount(0);
    await page.keyboard.press("Escape");
    await chooseOption(subcategory, "coins-and-medals");
    await expect(page.getByText("Documentation required", { exact: true })).toBeVisible();
    await chooseOption(page.getByLabel("Subcategory", { exact: true }), "clocks-and-watches");
    await expect(page.getByText("Standard review", { exact: true })).toBeVisible();
    await page.getByRole("button", { name: "Save draft" }).click();
    await expect(page.getByRole("status")).toHaveText("Draft saved.");
    itemId = new URL(page.url()).searchParams.get("item");
    expect(itemId).toBeTruthy();
    await expect(page.getByLabel("Category", { exact: true })).toHaveAttribute(
      "value",
      "antiques-and-collectibles",
    );
    await expect(page.getByLabel("Subcategory", { exact: true })).toHaveAttribute(
      "value",
      "clocks-and-watches",
    );
    await page.getByLabel("Item title").fill("Updated clock");
    await page.getByRole("button", { name: "Save draft" }).click();
    await expect(page.getByRole("link", { name: "Updated clock" })).toBeVisible();

    const jpeg = await readFile(new URL("../../public/pilot-clock.jpg", import.meta.url));
    const png = Buffer.from(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+pP1sAAAAASUVORK5CYII=",
      "base64",
    );
    await page.getByLabel("Item photos").setInputFiles([
      { buffer: jpeg, mimeType: "image/jpeg", name: "clock.jpg" },
      { buffer: png, mimeType: "image/png", name: "sample.png" },
    ]);
    const uploads = [];
    page.on("response", (response) => {
      if (new URL(response.url()).pathname === "/en/account/items/images") {
        uploads.push(response.status());
      }
    });
    await page.getByRole("button", { name: "Upload photos" }).click();
    await expect.poll(() => uploads).toEqual([204, 204]);
    await expect(page.getByRole("button", { name: /Remove photo/ })).toHaveCount(2);
    const first = page.getByRole("img", { name: "Updated clock (1)" });
    const second = page.getByRole("img", { name: "Updated clock (2)" });
    const secondPath = new URL(await second.getAttribute("src")).pathname;
    await page.getByRole("button", { name: "Move later 1" }).click();
    await expect
      .poll(async () => new URL(await first.getAttribute("src")).pathname)
      .toBe(secondPath);
    await page.getByRole("button", { name: "Remove photo 1" }).click();
    await expect(page.getByRole("button", { name: /Remove photo/ })).toHaveCount(1);
    await client.from("profiles").update({ username }).eq("user_id", sellerId).throwOnError();
    await client
      .from("personal_stores")
      .update({ is_public: true })
      .eq("user_id", sellerId)
      .throwOnError();
    const itemPath = `/en/${username}/items/${itemId}`;
    expect((await visitor.goto(itemPath))?.status()).toBe(404);
    await page.getByRole("button", { name: "Publish item" }).click();
    await expect(page.getByRole("status")).toHaveText("Item visibility updated.");
    await visitor.goto(`/en/${username}`);
    await visitor.getByRole("link", { name: "Updated clock" }).click();
    await expect(visitor.getByRole("heading", { name: "Updated clock" })).toBeVisible();
    await expect(visitor.getByRole("img", { name: "Updated clock" })).toBeVisible();
    await page.getByRole("button", { name: "Archive item" }).click();
    await expect(page.getByText("Archived", { exact: true })).toBeVisible();
    expect((await visitor.goto(itemPath))?.status()).toBe(404);
  } finally {
    await visitor.close();
    if (itemId) {
      const folder = `${sellerId}/${itemId}`;
      const store = client.storage.from("catalog-draft-images");
      const files = await store.list(folder);
      if (files.data?.length) await store.remove(files.data.map(({ name }) => `${folder}/${name}`));
    }
    await client.auth.admin.deleteUser(sellerId);
  }
});

test("a reviewer can request changes and approve an updated seller submission", async ({
  browser,
  page,
}) => {
  test.setTimeout(60_000);
  const adminKey = requireTestSupabaseAdminKey();
  const { supabase } = playwrightTestSettings();
  const client = createClient(supabase, adminKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const userIds = [];
  const reviewerPage = await browser.newPage({ baseURL: test.info().project.use.baseURL });
  try {
    const signIn = async (target) => {
      const { data, error } = await client.auth.admin.generateLink({
        email: `review-${randomUUID()}@example.test`,
        type: "invite",
      });
      if (error) throw new Error(`Local test invite failed: ${error.code}`);
      userIds.push(data.user.id);
      const query = new URLSearchParams({
        token_hash: data.properties.hashed_token,
        type: "invite",
      });
      await target.goto(`/en/auth/callback?${query}`);
      return data.user.id;
    };
    const sellerId = await signIn(page);
    const reviewerId = await signIn(reviewerPage);
    const role = await client.auth.admin.updateUserById(reviewerId, {
      app_metadata: { mezatonline_role: "moderator" },
    });
    if (role.error) throw new Error(`Local role assignment failed: ${role.error.code}`);
    const sellerName = `Catalog test seller ${sellerId}`;
    await page.goto("/en/account/business-verification");
    await page.getByLabel("Seller display name").fill(sellerName);
    await page.getByLabel("Registered business name").fill(`${sellerName} Ltd`);
    await page.getByLabel("City").fill("Istanbul");
    await page.getByRole("button", { name: "Submit application" }).click();
    await expect(page.getByText("Pending review", { exact: true })).toBeVisible();

    const denied = await page.goto("/en/admin/seller-review");
    expect(denied?.status()).toBe(404);
    await reviewerPage.goto("/en/admin/seller-review");
    const sellerCard = reviewerPage.getByRole("region", { name: sellerName });
    await expect(sellerCard.getByText("Pending review", { exact: true })).toBeVisible();
    await expect(sellerCard.getByText("Istanbul", { exact: true })).toBeVisible();
    await expect(sellerCard.locator("time")).toHaveAttribute("datetime", /T/);
    await sellerCard.getByRole("button", { name: `Verify ${sellerName}` }).click();
    await sellerCard.getByRole("button", { name: "Confirm verification" }).click();
    await expect(sellerCard).toHaveCount(0);
    await page.goto("/en/account/business-verification");
    await expect(page.getByText("Verified", { exact: true })).toBeVisible();

    const title = `Review clock ${sellerId}`;
    await page.goto("/en/account/items");
    await page.getByLabel("Item title").fill(title);
    await chooseOption(page.getByLabel("Category", { exact: true }), "antiques-and-collectibles");
    await chooseOption(page.getByLabel("Subcategory", { exact: true }), "clocks-and-watches");
    await page.getByRole("button", { name: "Save draft" }).click();
    await expect(page.getByRole("status")).toHaveText("Draft saved.");
    await page.getByRole("button", { name: "Submit for review" }).click();
    await expect(page.getByRole("status")).toHaveText("Item submitted for review.");
    await expect(page.getByRole("button", { name: "Save draft" })).toHaveCount(0);

    await reviewerPage.goto("/en/admin/item-review");
    const reviewCard = reviewerPage.getByRole("region", { name: title });
    await expect(reviewCard.getByText("Pending review", { exact: true }).first()).toBeVisible();
    const form = reviewCard.getByRole("form", { name: title });
    await form.getByLabel("Review note (optional, visible to the seller)").fill("Add the origin.");
    await form.getByRole("button", { name: "Request changes" }).click();
    await expect(reviewerPage.getByRole("status")).toHaveText("Item decision saved.");

    await page.reload();
    await expect(page.getByText("Add the origin.")).toBeVisible();
    await page.getByLabel("Description", { exact: true }).fill("Purchased at a sale in Istanbul.");
    await page.getByRole("button", { name: "Save draft" }).click();
    await expect(page.getByRole("status")).toHaveText("Draft saved.");
    await page.getByRole("button", { name: "Submit for review" }).click();
    await expect(page.getByRole("status")).toHaveText("Item submitted for review.");
    await reviewerPage.reload();
    await expect(reviewCard.getByText("Add the origin.", { exact: true })).toBeVisible();
    await form.getByRole("button", { exact: true, name: "Approve" }).click();
    await expect(reviewerPage.getByRole("status")).toHaveText("Item decision saved.");
    await page.reload();
    const approvedListing = page.getByRole("region", { name: title });
    await expect(approvedListing.getByText("Approved", { exact: true })).toBeVisible();
    await expect(approvedListing.getByText("Clocks and watches", { exact: true })).toBeVisible();
    await expect(approvedListing.getByText("Standard review", { exact: true })).toBeVisible();
    await expect(page.getByRole("button", { name: "Save draft" })).toHaveCount(0);
  } finally {
    await reviewerPage.close();
    for (const id of userIds) await client.auth.admin.deleteUser(id);
  }
});
