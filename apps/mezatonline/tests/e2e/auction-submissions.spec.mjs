import { execFileSync } from "node:child_process";
import { randomUUID } from "node:crypto";

import { expect, test } from "@playwright/test";
import {
  defaultTestDatabaseUrl,
  playwrightTestSettings,
  requireTestSupabaseAdminKey,
} from "@shared/env/mezatonline-test";
import { createClient } from "@supabase/supabase-js";

test("members submit auction terms and staff approve a scheduled lot", async ({
  browser,
  page,
}) => {
  test.setTimeout(60_000);
  const key = requireTestSupabaseAdminKey();
  const db = defaultTestDatabaseUrl();
  const { supabase } = playwrightTestSettings();
  if (!["127.0.0.1", "localhost", "[::1]"].includes(new URL(db).hostname)) {
    throw new Error("Auction submission tests require a local database");
  }
  const client = createClient(supabase, key, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const staffPage = await browser.newPage({ baseURL: test.info().project.use.baseURL });
  const visitor = await browser.newPage({
    baseURL: test.info().project.use.baseURL,
    viewport: { height: 740, width: 360 },
  });
  const accounts = [];
  let itemId;
  async function signIn(target, role) {
    const { data, error } = await client.auth.admin.generateLink({
      email: `submission-${randomUUID()}@example.test`,
      type: "invite",
    });
    if (error) throw new Error(`Local test invite failed: ${error.code}`);
    accounts.push(data.user.id);
    if (role) {
      const update = await client.auth.admin.updateUserById(data.user.id, {
        app_metadata: { mezatonline_role: role },
      });
      if (update.error) throw update.error;
    }
    const query = new URLSearchParams({ token_hash: data.properties.hashed_token, type: "invite" });
    await target.goto(`/en/auth/callback?${query}`);
    return data.user.id;
  }

  try {
    const owner = await signIn(page);
    await signIn(staffPage, "moderator");
    const username = `auction_${owner.slice(0, 8)}`;
    await client.from("profiles").update({ username }).eq("user_id", owner).throwOnError();
    await client
      .from("personal_stores")
      .update({ is_public: true })
      .eq("user_id", owner)
      .throwOnError();
    itemId = randomUUID();
    const title = `Auction submission ${itemId.slice(0, 8)}`;
    await client
      .from("catalog_items")
      .insert({ category: "collectibles", id: itemId, seller_id: owner, title })
      .throwOnError();
    expect((await page.goto("/en/admin/auction-submissions"))?.status()).toBe(404);
    await page.goto(`/en/account/items?item=${itemId}`);
    await page.getByRole("link", { name: "Send to auction" }).click();
    const localDate = (days) => new Date(Date.now() + days * 86400000).toISOString().slice(0, 16);
    await page.getByLabel("Start time (Türkiye)").fill(localDate(1));
    await page.getByLabel("End time (Türkiye)").fill(localDate(2));
    await page.getByLabel("Opening price in TL").fill("125.50");
    await page.getByLabel("Bid increment in TL").fill("10");
    await page.getByRole("button", { name: "Submit auction for review" }).click();
    await expect(page.getByRole("status")).toHaveText("Auction submitted for review.");
    const request = new URL(page.url()).searchParams.get("submission");
    const auctionPath = `/en/auctions/auction-${request}`;
    const previewQuery = new URLSearchParams({ q: title });
    await visitor.goto(`/en/auctions?${previewQuery}`);
    await expect(visitor.getByRole("link", { exact: true, name: title })).toHaveCount(0);
    expect((await visitor.goto(auctionPath))?.status()).toBe(404);

    await staffPage.goto("/en/admin/auction-submissions");
    const review = staffPage.getByRole("form", { name: title });
    await review.getByLabel("Reason for the decision").fill("Please update the bid increment.");
    await review.getByRole("button", { name: "Request changes" }).click();
    await expect(staffPage.getByRole("status")).toHaveText("Auction decision saved.");
    await page.reload();
    await expect(page.getByText("Please update the bid increment.")).toBeVisible();
    await page.getByLabel("Bid increment in TL").fill("20");
    await page.getByRole("button", { name: "Submit auction for review" }).click();
    await expect(page.getByRole("status")).toHaveText("Auction submitted for review.");

    await staffPage.reload();
    const approval = staffPage.getByRole("form", { name: title });
    await expect(approval).toBeVisible();
    await approval.getByLabel("Reason for the decision").fill("Approved for the pilot schedule.");
    await approval.getByRole("button", { name: "Approve auction" }).click();
    await expect(staffPage).toHaveURL(/notice=decision/);
    await expect(staffPage.getByRole("status")).toHaveText("Auction decision saved.");
    await page.goto(`/en/account/auctions?submission=${request}`);
    const viewAuction = page.getByRole("link", { name: "View auction" });
    await expect
      .poll(
        async () => {
          // Read the published link from a fresh server render after moderation.
          await page.reload();
          return (await viewAuction.count()) > 0 ? viewAuction.getAttribute("href") : null;
        },
        { timeout: 20000 },
      )
      .toBe(`/en/auctions/auction-${request}`);
    await expect(page.getByText("Scheduled", { exact: true }).first()).toBeVisible();
    const filter = new URLSearchParams({
      category: "collectibles",
      price: "125.50",
      seller: username,
    });
    await visitor.goto(`/en/auctions?${filter}`);
    await expect(visitor.getByRole("link", { exact: true, name: title })).toBeVisible();
    await visitor.getByRole("link", { exact: true, name: title }).click();
    await expect(visitor.getByRole("heading", { level: 1, name: title })).toBeVisible();
    await expect(visitor.getByRole("link", { name: new RegExp(username) })).toHaveAttribute(
      "href",
      `/en/${username}`,
    );
    await visitor.getByRole("button", { name: "Open navigation" }).click();
    await visitor.getByRole("menuitem", { name: "Turkish" }).click();
    await expect(visitor).toHaveURL(new RegExp(`/tr/auctions/auction-${request}$`));
    expect(await visitor.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      360,
    );
    filter.set("ending", "1");
    await visitor.goto(`/en/auctions?${filter}`);
    await expect(visitor.getByRole("link", { exact: true, name: title })).toHaveCount(0);
  } finally {
    await staffPage.close();
    await visitor.close();
    if (itemId) {
      execFileSync("psql", [
        db,
        "-Xq",
        "-v",
        "ON_ERROR_STOP=1",
        "-c",
        `delete from auction_private.auctions where catalog_item_id = '${itemId}';
        delete from auction_private.auction_submissions where item_id = '${itemId}';`,
      ]);
    }
    for (const userId of accounts) await client.auth.admin.deleteUser(userId);
  }
});
