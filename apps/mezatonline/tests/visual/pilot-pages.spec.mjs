import { expect } from "@playwright/test";

import {
  locales,
  privatePages,
  publicPages,
  test,
  visitPilotPage,
} from "../playwright/pilot-pages.mjs";

async function capturePage(page, name, testInfo) {
  const root = page.locator("html");
  const scheme = testInfo.project.use.colorScheme;
  await expect(root).toHaveClass(new RegExp(`\\b${scheme}\\b`));
  await expect.poll(() => root.evaluate((html) => html.scrollWidth <= html.clientWidth)).toBe(true);
  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    mask: [page.locator('time, [data-slot="auction-countdown"]')],
    maskColor: "#8b8793",
    path: testInfo.outputPath(`${name}.png`),
  });
}

for (const locale of locales) {
  test.describe(locale, () => {
    for (const { name, path } of publicPages) {
      test(`${name} screenshot`, async ({ page }, testInfo) => {
        await visitPilotPage(page, locale, path);
        await capturePage(page, name, testInfo);
      });
    }

    test("protected page screenshots", async ({ sellerStaffPage }, testInfo) => {
      for (const { name, path } of privatePages) {
        await test.step(name, async () => {
          await visitPilotPage(sellerStaffPage, locale, path);
          await capturePage(sellerStaffPage, name, testInfo);
        });
      }
    });
  });
}
