import { randomUUID } from "node:crypto";

import { expect, type Page } from "@playwright/test";

import { test } from "../../support/fixture-owners";

async function checkPublishedLayout(page: Page) {
  const title = page.getByRole("heading", { level: 1 });
  await expect(title).toHaveText("A table under the olive trees");
  await expect(page.getByRole("heading", { name: "Before dinner" })).toBeVisible();
  const hero = page.locator('[data-page-width="bleed"]');
  await expect(hero).toBeVisible();
  await page.evaluate(() => document.fonts.ready);
  for (const width of [320, 390, 768, 1440]) {
    await page.setViewportSize({ height: 800, width });
    const dimensions = await hero.evaluate((element) => {
      const row = element.getBoundingClientRect();
      const bounds = element.closest("main")?.getBoundingClientRect();
      const style = getComputedStyle(element);
      return {
        gradient: style.backgroundImage.includes("linear-gradient"),
        height: row.height,
        inside: bounds?.left === row.left && bounds?.right === row.right,
        overflow: document.documentElement.scrollWidth > window.innerWidth,
        reading: element.querySelector("h1")?.closest("section")?.clientWidth,
      };
    });
    expect(dimensions).toMatchObject({ gradient: true, inside: true, overflow: false });
    expect(dimensions.reading).toBeLessThanOrEqual(760);
    expect(dimensions.height).toBeGreaterThanOrEqual(400);
  }
}

test("moves a section, combines columns and publishes a readable full-width hero", async ({
  page,
  seedOwner,
  request,
}, info) => {
  test.setTimeout(100_000);
  page.setDefaultTimeout(12_000);
  await seedOwner("pageforge");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const handle = `garden-${randomUUID().slice(0, 8)}`;
  const button = (name: string) => page.getByRole("button", { exact: true, name });
  const choose = async (label: string, value: string) => {
    await page.getByRole("combobox", { exact: true, name: label }).click();
    await page.getByRole("option", { exact: true, name: value }).click();
  };
  await page.goto("/studio/sites");
  await page.getByLabel("Site name").fill("Garden suppers");
  await page.getByLabel("Site handle").fill(handle);
  await button("Create site").click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
  await button("Add").click();
  await page.getByText("Create a page with a custom URL").click();
  await page.getByRole("textbox", { name: "Page name" }).fill("Home");
  await page.getByRole("textbox", { name: "Page slug" }).fill("home");
  await button("Create page").click();
  await expect(page).toHaveURL(/\/pages\/[a-f0-9-]+$/);
  const editor = page.url();

  await button("Add").click();
  await button("Add services").click();
  await page
    .getByRole("textbox", { exact: true, name: "Heading" })
    .fill("A table under the olive trees");
  await button("Done").click();
  await button("Page").click();
  await choose("Site header", "Compact");
  await choose("Page heading", "First section heading");
  await page.locator("summary").filter({ hasText: "A table under the olive trees" }).click();
  await choose("Row width", "Full width");
  await choose("Row surface", "Gradient");
  await choose("Minimum height", "Half screen");
  await choose("Content width", "Reading");
  await choose("Row spacing", "Tight");
  await button("Add column").click();
  await button("Add FAQ").click();
  await page.getByRole("textbox", { exact: true, name: "Heading" }).fill("Before dinner");
  await button("Done").click();
  await button("Outline").click();
  const move = button("Move section · Before dinner");
  const placements = page
    .getByRole("complementary", { name: "Page layout" })
    .locator("[data-placement]");
  const placementIds = () =>
    placements.evaluateAll((els) => els.map((el) => el.getAttribute("data-placement")));
  await expect(placements).toHaveCount(2);
  const ids = await placementIds();
  if (info.project.name === "desktop-chromium") {
    await move.dragTo(button("Edit A table under the olive trees"));
    await expect(placements.first()).toHaveAttribute("data-placement", ids[1]!);
    await button("Undo").click();
    await button("Outline").click();
  }
  await move.press("Enter");
  await button("Row 1 · Left column · At the end").press("Enter");
  await expect(button("Add to row 1, column 2")).toBeVisible();
  await button("Undo").click();
  await button("Outline").click();
  await page.getByText("Row options", { exact: true }).click();
  await button("Combine columns").click();
  await expect(page.getByRole("dialog").getByRole("listitem")).toHaveCount(2);
  await button("Cancel").click();
  await expect(button("Add to row 1, column 2")).toBeVisible();
  await button("Combine columns").click();
  await button("Apply layout").click();
  await expect(button("Add to row 1, column 2")).toHaveCount(0);
  await button("Undo").click();
  await button("Outline").click();
  await expect(button("Add to row 1, column 2")).toBeVisible();
  await button("Redo").click();
  await button("Save design").click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.reload();
  await button("Outline").click();
  await expect(placements).toHaveCount(2);
  expect(await placementIds()).toEqual(ids);
  await expect(button("Add to row 1, column 2")).toHaveCount(0);
  await page.goto(`${editor}/preview`);
  await checkPublishedLayout(page);
  expect((await request.get(`/${handle}`)).status()).toBe(404);
  await page.goto(editor);
  await page.getByRole("link", { name: "Review & publish" }).click();
  await button("Publish reviewed draft").click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
  await page.goto(`/${handle}`);
  await checkPublishedLayout(page);
});
