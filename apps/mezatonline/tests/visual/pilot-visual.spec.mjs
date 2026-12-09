import { expect, test } from "@playwright/test";

async function expectNoHorizontalOverflow(page) {
  const { clientWidth, scrollWidth } = await page.locator("html").evaluate((root) => ({
    clientWidth: root.clientWidth,
    scrollWidth: root.scrollWidth,
  }));
  expect(scrollWidth).toBeLessThanOrEqual(clientWidth);
}

test("auction content fits and can be reached from the keyboard", async ({ page }, testInfo) => {
  await page.goto("/en?lot=clock");
  await expect(page.locator("html")).toHaveAttribute("lang", "en");
  await expect(page.getByRole("heading", { name: "French mantel clock" })).toBeVisible();
  await expectNoHorizontalOverflow(page);

  await page.keyboard.press("Tab");
  const skipLink = page.getByRole("link", { name: "Skip to content" });
  await expect(skipLink).toBeFocused();
  await expect(skipLink).toHaveCSS("outline-style", "solid");
  await page.keyboard.press("Enter");
  await expect(page.getByRole("main")).toBeFocused();

  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath("auction.png"),
  });
});

test("language switching preserves the lot and sign-in stays within the viewport", async ({
  page,
}, testInfo) => {
  await page.goto("/en/sign-in?lot=clock");
  const mobileMenu = page.getByRole("button", { name: "Open navigation" });
  if (await mobileMenu.isVisible()) {
    await mobileMenu.click();
    await page.getByRole("menuitem", { name: "Turkish" }).click();
  } else {
    await page.getByRole("link", { name: "Turkish" }).click();
  }
  await expect(page).toHaveURL(/\/tr\/sign-in\?lot=clock$/);
  await expect(page.locator("html")).toHaveAttribute("lang", "tr");
  await expect(page.getByRole("main").getByRole("heading")).toBeVisible();
  await expectNoHorizontalOverflow(page);

  await page.screenshot({
    animations: "disabled",
    fullPage: true,
    path: testInfo.outputPath("sign-in.png"),
  });
});
