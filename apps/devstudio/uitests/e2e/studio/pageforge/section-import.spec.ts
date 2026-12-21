import { randomUUID } from "node:crypto";

import { expect, test } from "../../support/fixture-owners";
import { allowFixturePages } from "../../support/pageforge-audience";

const shop = {
  items: [
    {
      actionLabel: "Buy a bowl",
      category: "Table",
      href: "/checkout/bowl",
      id: "bowl",
      price: "€28",
      title: "Clay bowl",
    },
    { category: "Decor", id: "vase", price: "€48", title: "Glazed vase" },
  ],
  layout: "filtered",
  origin: "https://shop.example",
  title: "Ceramics",
};
const workshop = {
  audience: "Beginners",
  date: "12 April",
  description: "Shape your own bowl.",
  labels: {
    about: "About",
    audience: "For",
    date: "Date",
    location: "Venue",
    speakers: "Speakers",
  },
  location: "East workshop",
  registration: {
    action: { href: "https://organizer.example/workshop", label: "Reserve a place" },
    status: "Open",
  },
  speakers: [{ id: "anna", name: "Anna Cruz" }],
  title: "Open studio",
};

test("imported sections stay editable and publish their seller and organizer links", async ({
  page,
  seedOwner,
}) => {
  await seedOwner("pageforge");
  await page.emulateMedia({ reducedMotion: "reduce" });
  const button = (name: string) => page.getByRole("button", { exact: true, name });
  const handle = `clay-${randomUUID().slice(0, 8)}`;
  await page.goto("/studio/sites");
  await page.getByLabel("Site name").fill("Clay workshop");
  await page.getByLabel("Site handle").fill(handle);
  await button("Create site").click();
  await expect(page).toHaveURL(/\/studio\/sites\/[a-f0-9-]+$/);
  await button("Add").click();
  await page.getByText("Create a page with a custom URL").click();
  await page.getByRole("textbox", { name: "Page name" }).fill("Workshops");
  await page.getByRole("textbox", { name: "Page slug" }).fill("workshops");
  await button("Create page").click();
  await expect(page).toHaveURL(/\/pages\/[a-f0-9-]+$/);
  for (const [section, url] of [
    [shop, "https://shop.example/checkout/bowl"],
    [workshop, workshop.registration.action.href],
  ] as const) {
    await page
      .getByRole("group", { name: "Page tools" })
      .getByRole("button", { exact: true, name: "Catalog" })
      .click();
    await button("Import shop or event").click();
    await page.getByRole("textbox", { name: "Section JSON" }).fill(JSON.stringify(section));
    await button("Preview import").click();
    await expect(page.getByText(url, { exact: true })).toBeVisible();
    await button("Add imported section").click();
    if (section === shop)
      await page.getByRole("textbox", { exact: true, name: "Heading" }).fill("Studio ceramics");
    await button("Done").click();
  }
  await button("Save design").click();
  await expect(page.getByText("All changes saved", { exact: true })).toBeVisible();
  await page.reload();
  await expect(page.getByRole("heading", { name: "Studio ceramics" })).toBeVisible();
  await page.getByRole("link", { name: "Review & publish" }).click();
  await allowFixturePages(page);
  await button("Publish reviewed draft").click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
  await page.goto(`/${handle}`);
  await expect(page.getByRole("heading", { name: "Studio ceramics" })).toBeVisible();
  await expect(page.getByText("€28", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Buy a bowl" })).toHaveAttribute(
    "href",
    "https://shop.example/checkout/bowl",
  );
  await expect(page.getByText("Glazed vase", { exact: true })).toBeVisible();
  await button("Table").press("Space");
  await expect(page.getByText("Glazed vase", { exact: true })).toHaveCount(0);
  await expect(page.getByText("Anna Cruz", { exact: true })).toBeVisible();
  await expect(page.getByText("Beginners", { exact: true })).toBeVisible();
  await expect(page.getByRole("link", { name: "Reserve a place" })).toHaveAttribute(
    "href",
    workshop.registration.action.href,
  );
});
