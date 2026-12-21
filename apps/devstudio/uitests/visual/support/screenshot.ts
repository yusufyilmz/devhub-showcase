import { expect, type Locator, type Page } from "@playwright/test";

type PageScreenshotOptions = {
  // Name of the baseline file, stored next to the spec in `<spec>-snapshots/`.
  name: string;
  // Locator for a heading or landmark that proves the page has rendered.
  ready: (page: Page) => Locator;
  fullPage?: boolean;
};

// Waits until the document height stops changing, so lazily revealed sections
// and font swaps do not leak into the capture.
export async function waitForStableLayout(page: Page, timeout = 15_000) {
  const height = () => page.evaluate(() => document.documentElement.scrollHeight);
  await expect.poll(height, { intervals: [500], timeout }).toBe(await height());
}

// Renders the page, waits for its ready landmark and stable layout, then
// compares a screenshot against the stored baseline.
export async function expectPageScreenshot(
  page: Page,
  path: string,
  { name, ready, fullPage = true }: PageScreenshotOptions,
) {
  const response = await page.goto(path);
  expect(response?.ok(), `Expected ${path} to return a successful response`).toBe(true);
  await expect(ready(page)).toBeVisible();
  await waitForStableLayout(page);
  await expect(page).toHaveScreenshot(`${name}.png`, { fullPage, timeout: 15_000 });
}
