import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import { getMessages } from "@mezatonline/i18n";

import { ProfilePage } from "@/app/views/profile/profile-page";

describe("member account dashboard", () => {
  it("exposes member selling and shopping destinations without an application step", () => {
    const html = renderToStaticMarkup(
      createElement(ProfilePage, {
        error: null,
        locale: "en",
        lot: "clock",
        messages: getMessages("en"),
        orders: [],
        profile: { username: "my_store" },
        saveAction: async () => {},
        saveFailed: false,
        saves: [],
        updateProfile: async () => ({}),
      }),
    );

    for (const [path, label] of [
      ["/en/my_store", "My Store"],
      ["/en/account/items?lot=clock", "Manage Items"],
      ["/en/account/auctions", "My Auctions"],
      ["#liked-items", "Likes"],
      ["#followed-members", "Following"],
      ["#purchases", "Purchases"],
      ["#sales", "Sales"],
      ["/en/account/business-verification?lot=clock", "Business verification"],
    ]) {
      expect(html).toContain(`href="${path}"`);
      expect(html).toContain(label);
    }
    expect(html).toContain("This is your private account. It is not your public store.");
    expect(html).toContain("These stay off until you choose them.");
    expect(html).not.toContain('name="showPurchases" checked');
  });
});
