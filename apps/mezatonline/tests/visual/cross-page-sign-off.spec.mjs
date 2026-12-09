import { expect } from "@playwright/test";

import { test } from "../playwright/pilot-pages.mjs";
import { projectLocales, signOffVisits } from "../playwright/visual-sign-off.mjs";
import { checkVisit, installLayoutShiftProbe } from "../playwright/visual-sign-off-page.mjs";

test.describe.configure({ timeout: 300_000 });

test("guest surfaces meet the cross-page sign-off", async ({ page }, testInfo) => {
  await installLayoutShiftProbe(page);
  await walk(page, "guest", testInfo);
});

test("member surfaces meet the cross-page sign-off", async ({ buyerPage }, testInfo) => {
  await installLayoutShiftProbe(buyerPage);
  await walk(buyerPage, "member", testInfo);
});

test("admin surfaces meet the cross-page sign-off", async ({ sellerStaffPage }, testInfo) => {
  await installLayoutShiftProbe(sellerStaffPage);
  await walk(sellerStaffPage, "admin", testInfo);
});

async function walk(page, auth, testInfo) {
  const visits = signOffVisits.filter((visit) => visit.auth === auth);
  expect(visits.length).toBeGreaterThan(0);
  for (const locale of projectLocales(testInfo.project.name)) {
    for (const visit of visits) {
      await test.step(`${locale} ${visit.id} ${visit.state}`, async () => {
        await checkVisit(page, visit, locale, testInfo);
      });
    }
  }
}
