import { randomUUID } from "node:crypto";

import { test as base, expect } from "@playwright/test";
import { playwrightTestSettings, requireTestSupabaseAdminKey } from "@shared/env/mezatonline-test";
import { createClient } from "@supabase/supabase-js";

export const locales = ["en", "tr"];

export const publicPages = [
  { name: "home", path: "" },
  { name: "auction", path: "/auctions/clock" },
  { name: "catalog", path: "/auctions" },
  { name: "listing-policy", path: "/listing-policy" },
  { name: "sign-in", path: "/sign-in" },
];

export const privatePages = [
  { name: "profile", path: "/profile" },
  { name: "seller-application", path: "/account/business-verification" },
  { name: "seller-items", path: "/account/items" },
  { name: "seller-review", path: "/admin/seller-review" },
  { name: "item-review", path: "/admin/item-review" },
];

export async function visitPilotPage(page, locale, path) {
  const response = await page.goto(`/${locale}${path}`);
  expect(response?.ok()).toBe(true);
  await expect(page).toHaveURL(new URL(`/${locale}${path}`, page.url()).href);
  await expect(page.locator("html")).toHaveAttribute("lang", locale);
  await expect(page.getByRole("main").getByRole("heading", { level: 1 })).toBeVisible();
}

async function signInAs(page, options, use) {
  const adminKey = requireTestSupabaseAdminKey();
  const { supabase } = playwrightTestSettings();
  const admin = createClient(supabase, adminKey, {
    auth: { autoRefreshToken: false, persistSession: false },
  });
  const { data, error } = await admin.auth.admin.generateLink({
    email: `browser-${randomUUID()}@example.test`,
    type: "invite",
  });
  if (error) throw new Error(`Local test invite failed: ${error.code}`);
  const userId = data.user.id;
  try {
    if (options.moderator) {
      const result = await admin.auth.admin.updateUserById(userId, {
        app_metadata: { mezatonline_role: "moderator" },
      });
      if (result.error) throw new Error(`Local role assignment failed: ${result.error.code}`);
    }
    if (options.verifiedSeller) {
      await admin
        .from("seller_applications")
        .insert({
          applicant_id: userId,
          city: "Istanbul",
          display_name: "Pilot coverage seller",
          seller_type: "individual",
          status: "verified",
        })
        .throwOnError();
    }
    const query = new URLSearchParams({ token_hash: data.properties.hashed_token, type: "invite" });
    await page.goto(`/en/auth/callback?${query}`);
    await expect(page.getByRole("button", { name: "My account" })).toBeVisible();
    await use(page);
  } finally {
    const result = await admin.auth.admin.deleteUser(userId);
    expect.soft(result.error?.code, "Local test user cleanup").toBeUndefined();
  }
}

export const test = base.extend({
  buyerPage: async ({ page }, use) => signInAs(page, {}, use),
  sellerStaffPage: async ({ page }, use) =>
    signInAs(page, { moderator: true, verifiedSeller: true }, use),
});
