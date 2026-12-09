import { execFile } from "node:child_process";
import { randomUUID } from "node:crypto";
import { promisify } from "node:util";

import { expect, test } from "@playwright/test";
import {
  playwrightTestSettings,
  requireTestSupabaseAdminKey,
  testMobileScreenshotPath,
} from "@shared/env/mezatonline-test";
import { createClient } from "@supabase/supabase-js";

const run = promisify(execFile);

const settings = playwrightTestSettings();
const secret = requireTestSupabaseAdminKey();

test.describe("auction browser pilot", () => {
  let admin;
  const ids = [];
  const lots = [];

  const sql = (statement) =>
    run("psql", [settings.database, "-XqAt", "-v", "ON_ERROR_STOP=1", "-c", statement]);

  async function account() {
    const email = `${randomUUID()}@example.test`;
    const password = randomUUID();
    const { data, error } = await admin.auth.admin.createUser({
      app_metadata: { mezatonline_pilot: true },
      email,
      email_confirm: true,
      password,
    });
    if (error) throw error;
    ids.push(data.user.id);
    return { email, id: data.user.id, password };
  }

  async function createLot(seller) {
    const id = randomUUID();
    await sql(`insert into auction_private.auctions (
      id, slug, title, seller_id, published, starts_at, ends_at, opening_kurus, increment_kurus, reserve_kurus, buy_now_kurus
    ) values ('${id}', '${id}', 'Browser test lot', '${seller.id}', true,
      now() - interval '1 minute', now() + interval '1 hour', 4000000, 100000, 4100000, 7500000);`);
    lots.push(id);
    return id;
  }

  async function login(page, accountInfo, lot) {
    await page.goto(`${settings.app}/en/?lot=${lot}`);
    await page.getByRole("link", { name: /Sign in to bid/ }).click();
    await page.getByLabel("Email").fill(accountInfo.email);
    await page.getByLabel("Password", { exact: true }).fill(accountInfo.password);
    await page.getByRole("button", { name: "Sign in" }).click();
    await page.getByRole("button", { name: "My account" }).waitFor();
    await page.getByRole("heading", { name: "Browser test lot" }).waitFor();
  }

  async function bid(page, amount) {
    await page.getByLabel("Your bid").fill(amount);
    await page.getByRole("button", { name: "Place bid" }).click();
    const dialog = page.getByRole("dialog");
    await dialog.getByRole("button", { name: "Confirm" }).click();
    await dialog.getByText("Your bid of", { exact: false }).waitFor();
    await dialog.getByRole("button", { name: "Close" }).click();
  }

  test.beforeAll(() => {
    for (const url of Object.values(settings)) {
      if (!url) throw new Error("Missing local test URL");
      const hostname = new URL(url).hostname;
      if (!["127.0.0.1", "localhost", "[::1]"].includes(hostname)) {
        throw new Error(`Refusing to run against ${hostname}`);
      }
    }
    if (!secret) throw new Error("Missing TEST_SUPABASE_ADMIN_KEY");
    admin = createClient(settings.supabase, secret, {
      auth: { autoRefreshToken: false, persistSession: false },
    });
  });

  test.afterAll(async () => {
    if (lots.length) {
      await sql(
        `delete from auction_private.auctions where id in (${lots.map((id) => `'${id}'`).join(", ")});`,
      );
    }
    await Promise.all(
      ids.map(async (id) => {
        const { error } = await admin.auth.admin.deleteUser(id);
        if (error) throw error;
      }),
    );
  });

  function observeAuctionChannel(page, lot) {
    const channel = { joined: false, refreshes: 0 };
    const topic = `realtime:auction:${lot}`;
    page.on("websocket", (socket) => {
      if (!socket.url().includes("/realtime/v1/websocket")) return;
      socket.on("framereceived", ({ payload }) => {
        if (typeof payload !== "string") {
          // Supabase encodes the topic and event consecutively in a binary broadcast.
          if (payload.includes(`${topic}auction_changed`)) channel.refreshes += 1;
          return;
        }
        const [, , frameTopic, event, reply] = JSON.parse(payload);
        if (frameTopic === topic && event === "phx_reply" && reply.status === "ok") {
          channel.joined = true;
        }
      });
    });
    return channel;
  }

  test("shows a seller badge with a keyboard tooltip and mobile explanation", async ({ page }) => {
    const seller = await account();
    const username = `trust_${seller.id.slice(0, 8)}`;
    await sql(`update public.profiles set username = '${username}' where user_id = '${seller.id}';
      update public.personal_stores set is_public = true where user_id = '${seller.id}';
      insert into auction_private.seller_reputation
        (user_id,eligible_completed_sales,eligible_reviews,eligible_star_sum,verified,policy_version)
      values ('${seller.id}',20,10,45,true,1);`);

    await page.setViewportSize({ height: 800, width: 1280 });
    await page.goto(`${settings.app}/en/${username}`);
    const badge = page.getByText("Verified seller", { exact: true });
    await badge.focus();
    await expect(page.getByRole("tooltip")).toContainText("settled sales");
    await page.keyboard.press("Escape");
    await expect(page.getByRole("tooltip")).toHaveCount(0);

    await page.setViewportSize({ height: 800, width: 350 });
    await page.goto(`${settings.app}/tr/${username}`);
    await expect(page.getByText("Doğrulanmış satıcı", { exact: true })).toBeVisible();
    await expect(page.getByText(/Tamamlanan satışlar/)).toBeVisible();
    expect(await page.locator("html").evaluate((root) => root.scrollWidth - root.clientWidth)).toBe(
      0,
    );
  });

  test("a late accepted bid refreshes both viewers even when one browser clock is skewed", async ({
    browser,
  }) => {
    const seller = await account();
    const first = await account();
    const second = await account();
    const lot = await createLot(seller);
    await sql(`update auction_private.auctions set ends_at = now() + interval '1 minute'
      where id = '${lot}';`);
    const pageA = await browser.newPage();
    const pageB = await browser.newPage();
    try {
      const channel = observeAuctionChannel(pageB, lot);
      await Promise.all([login(pageA, first, lot), login(pageB, second, lot)]);
      await expect.poll(() => channel.joined).toBe(true);
      await pageB.clock.setFixedTime(new Date("2000-01-01T00:00:00Z"));
      const deadline = (page) =>
        page.getByRole("region", { name: "Auction and price details" }).locator("time");
      const previous = await deadline(pageA).getAttribute("datetime");
      await bid(pageA, "40000");
      await expect.poll(() => channel.refreshes).toBe(1);
      await expect(deadline(pageA)).not.toHaveAttribute("datetime", previous);
      const extended = await deadline(pageA).getAttribute("datetime");
      expect(Date.parse(extended)).toBeGreaterThan(Date.parse(previous));
      await expect(deadline(pageB)).toHaveAttribute("datetime", extended);
      await pageB.reload();
      await expect(deadline(pageB)).toHaveAttribute("datetime", extended);
    } finally {
      await Promise.all([pageA.close(), pageB.close()]);
    }
  });

  test("covers bidding, buy-now, close, retry, and mobile layout", async ({ browser }) => {
    test.setTimeout(120_000);

    const seller = await account();
    const first = await account();
    const second = await account();
    const lot = await createLot(seller);
    const buyNowLot = await createLot(seller);
    const retryLot = await createLot(seller);
    const pageA = await browser.newPage({
      viewport: { height: 960, width: 1280 },
    });
    const pageB = await browser.newPage({
      deviceScaleFactor: 1,
      isMobile: true,
      viewport: { height: 844, width: 390 },
    });
    const channel = observeAuctionChannel(pageB, lot);
    await Promise.all([login(pageA, first, lot), login(pageB, second, lot)]);
    await expect.poll(() => channel.joined).toBe(true);

    const bidButton = pageA.getByRole("button", { name: "Place bid" });
    await bidButton.focus();
    await pageA.keyboard.press("Enter");
    const confirmation = pageA.getByRole("dialog", { name: "Confirm bid" });
    await confirmation.waitFor();
    expect(await confirmation.getAttribute("data-slot")).toBe("dialog-content");
    await pageA.keyboard.press("Tab");
    expect(
      await pageA.evaluate(() => Boolean(document.activeElement?.closest('[role="dialog"]'))),
    ).toBe(true);
    await pageA.keyboard.press("Escape");
    await confirmation.waitFor({ state: "hidden" });
    await pageA.waitForFunction(
      (button) => document.activeElement === button,
      await bidButton.elementHandle(),
    );

    const buyNowButton = pageA.getByRole("button", { name: /Buy now/ });
    await pageA.getByLabel("Your bid").focus();
    await buyNowButton.evaluate((button) => button.click());
    const buyNowConfirmation = pageA.getByRole("dialog", {
      name: "Confirm buy now",
    });
    await buyNowConfirmation.waitFor();
    await pageA.keyboard.press("Escape");
    await buyNowConfirmation.waitFor({ state: "hidden" });
    await pageA.waitForFunction(
      (button) => document.activeElement === button,
      await buyNowButton.elementHandle(),
    );

    await bid(pageA, "40000");
    await expect.poll(() => channel.refreshes).toBe(1);
    await expect(pageB.getByText("At least 41,000 TL")).toBeVisible();

    await pageB.context().setOffline(true);
    await bid(pageA, "41000");
    await pageB.context().setOffline(false);
    await expect(pageB.getByText("At least 42,000 TL")).toBeVisible({ timeout: 15000 });
    await bid(pageB, "42000");
    await pageA.getByText("At least 43,000 TL").waitFor();
    expect(await pageA.getByRole("button", { name: /Buy now/ }).count()).toBe(0);

    await sql(
      `update auction_private.auctions set ends_at = now() - interval '1 second' where id = '${lot}';`,
    );
    await pageB
      .getByText("Your pilot order is ready", { exact: false })
      .waitFor({ timeout: 25000 });
    await pageA.getByText("Sold", { exact: true }).waitFor({ timeout: 25000 });
    expect(await pageA.getByText("Your pilot order is ready", { exact: false }).count()).toBe(0);

    await pageA.goto(`${settings.app}/en/?lot=${buyNowLot}`);
    await pageA.getByRole("button", { name: /Buy now/ }).click();
    const dialog = pageA.getByRole("dialog");
    await dialog.getByRole("button", { name: "Confirm" }).click();
    await dialog.getByText("Pilot order created for", { exact: false }).waitFor();
    await dialog.getByRole("button", { name: "Close" }).click();
    await pageA.getByText("Your pilot order is ready", { exact: false }).waitFor();

    await pageA.getByRole("link", { name: "View order" }).click();
    await expect(pageA.getByText("Awaiting payment", { exact: true })).toBeVisible();
    await pageA.getByRole("button", { name: "Simulate decline" }).click();
    await expect(
      pageA.getByText("The simulated payment was declined", { exact: false }),
    ).toBeVisible();
    await pageA.getByRole("button", { name: "Simulate payment" }).click();
    await expect(pageA.getByText("Simulated payment recorded.")).toBeVisible();
    await pageA.reload();
    await expect(pageA.getByText("Paid", { exact: true })).toBeVisible();
    const otherBuyerResponse = await pageB.goto(pageA.url());
    expect(otherBuyerResponse?.status()).toBe(404);

    await pageA.goto(`${settings.app}/en/?lot=${retryLot}`);
    let responseLost;
    const interrupted = new Promise((resolve) => {
      responseLost = resolve;
    });
    const actionUrl = pageA.url();
    await pageA.route(actionUrl, async (route) => {
      if (route.request().method() !== "POST" || !route.request().headers()["next-action"]) {
        await route.continue();
        return;
      }
      const response = await route.fetch();
      await route.abort();
      responseLost(response.status());
    });
    await pageA.getByLabel("Your bid").fill("40000");
    await pageA.getByRole("button", { name: "Place bid" }).click();
    await pageA.getByRole("dialog").getByRole("button", { name: "Confirm" }).click();
    const timeout = AbortSignal.timeout(12000);
    expect(
      await Promise.race([
        interrupted,
        new Promise((_, reject) => {
          timeout.addEventListener(
            "abort",
            () => reject(new Error("Server action did not reach the browser interceptor")),
            { once: true },
          );
        }),
      ]),
    ).toBe(200);
    await pageA.unroute(actionUrl);
    await pageA.reload();
    await pageA.getByRole("button", { name: "Retry last action" }).click();
    const retryDialog = pageA.getByRole("dialog");
    await retryDialog.getByRole("button", { name: "Confirm" }).click();
    await retryDialog.getByText("Your bid of", { exact: false }).waitFor();
    expect(
      (
        await sql(`select count(*) from auction_private.bids where auction_id = '${retryLot}';`)
      ).stdout.trim(),
    ).toBe("1");

    const mobileScreenshot = testMobileScreenshotPath();
    if (mobileScreenshot) {
      await pageB.goto(`${settings.app}/en?lot=clock`);
      await pageB.getByRole("heading", { name: "French mantel clock" }).waitFor();
      expect(await pageB.evaluate(() => document.documentElement.scrollWidth <= innerWidth)).toBe(
        true,
      );
      await pageB.screenshot({
        fullPage: true,
        path: mobileScreenshot,
      });
    }
  });
});
