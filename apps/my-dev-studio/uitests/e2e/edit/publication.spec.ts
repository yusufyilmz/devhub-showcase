import { openEditor, selectEditorOption, selectEditorSection } from "../support/editor";
import { expect, test } from "../support/fixture-owners";
import { confirmPublication } from "../support/publication";

test("private saves, explicit snapshots, independent fields, rename and withdrawal", async ({
  page,
  context,
  browser,
  seedOwner,
}) => {
  const { email, profileId, username } = await seedOwner("publication");
  const visitor = await browser.newContext();
  const publicPage = await visitor.newPage();
  await page.goto(`/${username}/edit`);
  await openEditor(page);
  await selectEditorSection(page, "Field visibility");
  await page.getByRole("checkbox", { name: "Include email on website" }).uncheck();
  await page.getByRole("checkbox", { name: "Include phone on cv" }).uncheck();
  await selectEditorSection(page, "Publishing");
  await expect(
    page.getByRole("button", { exact: true, name: "Review publication" }),
  ).toBeDisabled();
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(page.locator(".editor-success")).toContainText("Saved privately");
  expect((await visitor.request.get(`http://localhost:3100/${username}`)).status()).toBe(404);
  await confirmPublication(page);
  await publicPage.goto(`/${username}`);
  await expect(publicPage.getByRole("heading", { level: 1 })).toContainText("Publication Owner");
  const arrangeName = "Arrange portfolio sections";
  await expect(publicPage.getByRole("link", { name: arrangeName })).toHaveCount(0);
  const ownerPortfolio = await context.newPage();
  await ownerPortfolio.goto(`/${username}`);
  await ownerPortfolio.getByRole("link", { name: arrangeName }).click();
  await expect(ownerPortfolio).toHaveURL(/view=arrange#portfolio-draft-preview$/);
  await expect(
    ownerPortfolio
      .frameLocator('iframe[title="Private draft preview"]')
      .getByRole("list", { name: arrangeName }),
  ).toBeVisible();
  await ownerPortfolio.close();
  const web = await (
    await visitor.request.get(
      `http://127.0.0.1:3101/rest/v1/portfolio_publications?id=eq.${profileId}`,
    )
  ).json();
  const cv = await (
    await visitor.request.get(
      `http://127.0.0.1:3101/rest/v1/portfolio_public_cvs?id=eq.${profileId}`,
    )
  ).json();
  expect(web.document.email).toBe("");
  expect(cv.document.email).toBe(email);
  expect(cv.document.phone).toBe("");
  expect((await visitor.request.get(`http://localhost:3100/${username}/cv.pdf`)).status()).toBe(
    200,
  );
  await selectEditorSection(page, "Field visibility");
  await selectEditorOption(page, "Portfolio discovery", "Unlisted · accessible by link");
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(page.locator(".editor-success")).toContainText("Saved privately");
  const locationTag = `<loc>http://localhost:3100/${username}</loc>`;
  expect(await (await visitor.request.get("http://localhost:3100/sitemap.xml")).text()).toContain(
    locationTag,
  );
  await confirmPublication(page);
  expect(
    await (await visitor.request.get("http://localhost:3100/sitemap.xml")).text(),
  ).not.toContain(locationTag);
  await publicPage.reload();
  await expect(publicPage.getByRole("heading", { level: 1 })).toContainText("Publication Owner");
  await expect(publicPage.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
  const unlistedCv = await visitor.request.get(`http://localhost:3100/${username}/cv.pdf`);
  expect(unlistedCv.status()).toBe(200);
  expect(unlistedCv.headers()["x-robots-tag"]).toContain("noindex");
  await selectEditorSection(page, "Profile");
  await page.getByRole("textbox", { exact: true, name: "Full name" }).fill("Private next revision");
  await selectEditorSection(page, "Publishing");
  await page.getByLabel("Username", { exact: true }).fill(`${username}-renamed`);
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(page.locator(".editor-success")).toContainText("Saved privately");
  await publicPage.reload();
  await expect(publicPage.getByRole("heading", { level: 1 })).toContainText("Publication Owner");
  expect((await visitor.request.get(`http://localhost:3100/${username}-renamed`)).status()).toBe(
    404,
  );
  await expect(page.getByRole("link", { name: "Open published portfolio ↗" })).toHaveAttribute(
    "href",
    `/${username}`,
  );
  await confirmPublication(page);
  const oldLink = await visitor.request.get(`http://localhost:3100/${username}`, {
    maxRedirects: 0,
  });
  expect(oldLink.status()).toBe(308);

  await publicPage.goto(`/${username}-renamed`);
  await expect(publicPage.getByRole("heading", { level: 1 })).toContainText(
    "Private next revision",
  );
  const finalUsername = `${username}-final`;
  await selectEditorSection(page, "Publishing");
  await page.getByLabel("Username", { exact: true }).fill(finalUsername);
  await page.getByRole("button", { exact: true, name: "Save changes" }).click();
  await expect(page.locator(".editor-success")).toContainText("Saved privately");
  await confirmPublication(page);
  for (const alias of [username, `${username}-renamed`]) {
    for (const suffix of ["", "/cv.pdf", "/icon.svg", "/share.png"]) {
      const redirect = await visitor.request.get(`http://localhost:3100/${alias}${suffix}`, {
        maxRedirects: 0,
      });
      expect(redirect.status()).toBe(308);
      const location = redirect.headers().location;
      if (!location) throw new Error("Alias redirect is missing its destination");
      expect(new URL(location, "http://localhost:3100").pathname).toBe(
        `/${finalUsername}${suffix}`,
      );
    }
  }
  await page.getByRole("button", { exact: true, name: "Withdraw public website and CV" }).click();
  await expect(page.getByText("Your saved draft is private until you publish it.")).toBeVisible();
  expect((await visitor.request.get(`http://localhost:3100/${username}-renamed`)).status()).toBe(
    404,
  );
  expect(
    (await visitor.request.get(`http://localhost:3100/${username}-renamed/cv.pdf`)).status(),
  ).toBe(404);
  // Stale-revision conflicts and non-manager denial are server-action results now; they are covered by
  // services/profile/publishing/publication.test.ts rather than by direct POSTs from this spec.
  await visitor.close();
});
