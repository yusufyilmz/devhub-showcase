import { randomUUID } from "node:crypto";

import { expect, type Page } from "@playwright/test";

import { test } from "../../support/fixture-owners";
import { allowFixturePages, attachReleaseEvidence } from "../../support/pageforge-audience";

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
  await expect(
    page.locator("details[open] > summary").filter({ hasText: "A table under the olive trees" }),
  ).toBeVisible();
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
  await allowFixturePages(page);
  await button("Publish reviewed draft").click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
  await page.goto(`/${handle}`);
  await checkPublishedLayout(page);
});

async function checkProfileRail(page: Page, stage: "preview" | "release") {
  const rows = page.locator("[data-page-width]");
  const profile = page.locator("[data-pinned-column]");
  await expect(rows).toHaveCount(3);
  await expect(rows.first()).toHaveAttribute("data-page-width", "bleed");
  await expect(rows.first().getByRole("heading", { level: 1 })).toHaveText(
    "Identity, type & digital design.",
  );
  await expect(profile).toContainText("Mira Sato");
  await expect(rows.nth(1)).toContainText("Selected work");
  await expect(rows.last()).toContainText("Let’s work together.");
  await page.evaluate(() => document.fonts.ready);
  // A 1440 × 800 window at 200% browser zoom has a 720 × 400 CSS viewport.
  const captureWidth = test.info().project.name.startsWith("mobile") ? 390 : 1440;
  for (const width of [320, 390, 720, 768, 1440]) {
    await page.setViewportSize({ height: width === 720 ? 400 : 800, width });
    await expect(profile).toHaveCSS("position", width < 768 ? "static" : "sticky");
    expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(
      width,
    );
    if (width === captureWidth) {
      await test.info().attach(`Profile ${stage} at ${width}px`, {
        body: await page.screenshot({ animations: "disabled", fullPage: true }),
        contentType: "image/png",
      });
    }
  }
  const top = () => profile.evaluate((rail) => rail.getBoundingClientRect().top);
  // scrollIntoView respects the document's scroll-padding and can stop before the rail pins.
  const alignRow = (index: number) =>
    rows.nth(index).evaluate((row) => {
      window.scrollBy({ behavior: "instant", top: row.getBoundingClientRect().top });
    });
  await alignRow(1);
  const pinned = await profile.evaluate((rail) => Number.parseFloat(getComputedStyle(rail).top));
  expect(pinned).toBeGreaterThan(0);
  expect(await top()).toBeCloseTo(pinned, 0);
  const start = await page.evaluate(() => window.scrollY);
  await page.evaluate(() => window.scrollBy({ behavior: "instant", top: 100 }));
  expect(await page.evaluate(() => window.scrollY)).toBeCloseTo(start + 100, 0);
  expect(await top()).toBeCloseTo(pinned, 0);
  await alignRow(2);
  const contactTop = await rows.last().evaluate((row) => row.getBoundingClientRect().top);
  const bottom = await profile.evaluate((rail) => rail.getBoundingClientRect().bottom);
  expect(bottom).toBeLessThanOrEqual(contactTop);
  expect(await top()).toBeLessThan(pinned);

  // The profile is taller than this viewport. It must remain scrollable from the start.
  await page.setViewportSize({ height: 100, width: 1440 });
  await expect(profile).toHaveCSS("position", "static");
  await page.setViewportSize({ height: 800, width: 1440 });
  await expect(profile).toHaveCSS("position", "sticky");
}

test("pins the cover profile beside work, releases it before contact and keeps later edits private", async ({
  browser,
  page,
  seedOwner,
  request,
}) => {
  test.setTimeout(100_000);
  const owner = await seedOwner("pageforge");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const button = (name: string) => page.getByRole("button", { exact: true, name });
  const choose = async (label: string, value: string) => {
    await page.getByRole("combobox", { exact: true, name: label }).click();
    await page.getByRole("option", { exact: true, name: value }).click();
  };
  const handle = `cover-${randomUUID().slice(0, 8)}`;
  await page.goto("/studio/sites");
  await page.getByLabel("Site name").fill("Studio journal");
  await page.getByLabel("Site handle").fill(handle);
  await button("Create site").click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
  const site = page.url();
  await page.goto(`${site}/pages/new`);
  await page.getByRole("textbox", { name: "Page title" }).fill("About");
  await button("Cover").press("Enter");
  await button("Choose sections").click();
  await button("Hero").click();
  await button("Profile").click();
  await button("Create page").click();
  await expect(page).toHaveURL(/\/pages\/[a-f0-9-]+$/);
  const editor = page.url();

  await button("Outline").click();
  await button("Row 2").click();
  await choose("Page heading", "First section heading");
  await choose("Minimum height", "Full screen");
  await button("Add column").click();
  await button("Browse catalog").click();
  await button("Work").click();
  await button("Add Work section").click();
  await button("Done").click();
  await button("Page").click();
  await button("Pin left").press("Enter");
  await expect(button("Pin left")).toHaveAttribute("aria-pressed", "true");
  await button("Close page settings").click();
  const resize = page.getByRole("separator", { name: "Resize page columns" });
  await resize.press("ArrowLeft");
  await expect(resize).toBeFocused();
  await expect(resize).toHaveAttribute("aria-valuenow", "45");
  await button("Catalog").click();
  await button("Contact").click();
  await button("Add Contact section").click();
  await button("Done").click();
  await button("Page").click();
  await choose("Minimum height", "Full screen");
  await button("Save design").click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.reload();
  await expect(resize).toHaveAttribute("aria-valuenow", "45");
  await page.goto(`${editor}/preview`);
  await checkProfileRail(page, "preview");
  expect((await request.get(`/${handle}`)).status()).toBe(404);

  await page.goto(editor);
  await page.getByRole("link", { name: "Review & publish" }).click();
  await allowFixturePages(page);
  await button("Publish reviewed draft").click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
  const [, siteId, pageId] =
    new URL(editor).pathname.match(/sites\/([^/]+)\/pages\/([^/]+)$/) ?? [];
  if (!siteId || !pageId) throw new Error("Missing fixture identifiers");
  await attachReleaseEvidence(request, owner, siteId, pageId);
  const guest = await browser.newPage({ reducedMotion: "reduce" });
  try {
    await guest.goto(new URL(`/${handle}`, editor).href);
    await checkProfileRail(guest, "release");
  } finally {
    await guest.close();
  }

  await page.goto(editor);
  await button("Outline").click();
  await button("Row 2").click();
  await button("Unpin").click();
  await button("Save design").click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.goto(`${editor}/preview`);
  await expect(page.getByRole("heading", { name: "Mira Sato" })).toBeVisible();
  await expect(page.locator("[data-pinned-column]")).toHaveCount(0);
  await page.goto(`/${handle}`);
  await expect(page.locator("[data-pinned-column]")).toContainText("Mira Sato");
});
