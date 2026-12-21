import { expect, test } from "@playwright/test";

import { authorableSectionTypes } from "@internal/types";

test("homepage showcases working section previews, templates and CV import", async ({ page }) => {
  await page.goto("/");
  await page.locator("#section-library").scrollIntoViewIfNeeded();
  const examples = page.getByRole("group", { name: "Section examples" });
  await examples.getByRole("button", { exact: true, name: "Timeline Show the journey" }).click();
  await expect(page.getByRole("heading", { exact: true, name: "Show the journey" })).toBeVisible();
  await examples.getByRole("button", { exact: true, name: "FAQ A little more context" }).click();
  await page.getByText("How do we start working together?", { exact: true }).click();
  await expect(
    page.getByText("Start with a conversation about your goals and ideas.", { exact: true }),
  ).toBeVisible();
  const total = authorableSectionTypes.length + 9;
  await expect(examples.getByRole("button")).toHaveCount(total);
  await expect(examples.locator("[data-preview-kind]")).toHaveCount(total);
  expect(
    await examples
      .locator(".library-picker-scroll")
      .evaluate((list) => list.scrollHeight > list.clientHeight),
  ).toBe(true);
  await page.getByRole("searchbox", { name: "Filter live section examples" }).fill("Languages");
  await examples
    .getByRole("button", {
      exact: true,
      name: "Languages List the languages you speak and your proficiency.",
    })
    .click();
  await expect(page.getByRole("region", { name: "Languages section example" })).toContainText(
    "Spanish",
  );
  await expect(
    page.getByRole("heading", { name: "A starting point you can reuse." }),
  ).toBeVisible();
  expect(await page.evaluate(() => document.documentElement.scrollWidth > window.innerWidth)).toBe(
    false,
  );
  await page.getByRole("link", { name: "Start with your CV" }).click();
  await expect(page).toHaveURL("/login");
});
