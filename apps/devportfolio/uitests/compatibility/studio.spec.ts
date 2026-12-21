import type { APIRequestContext } from "@playwright/test";

import { hashPortfolioPassword } from "@internal/lib/services/portfolio-password";

import {
  expect,
  fixtureToken,
  fixtureUrl,
  type ProfileOwner,
  portfolioUrl,
  signInAs,
  studioUrl,
  test,
} from "../fixtures";
import { ownerHandoff } from "./owner-handoff";

const enabled = { enabled: true, origin: portfolioUrl };
const snapshots = ["", "/cv.pdf", "/share.png", "/icon.svg"];
const direct = { maxRedirects: 0 };
const builderOff = "http://localhost:3103";

// Prepare known publication states via the loopback fixture. The assertions
// below use the public Studio host with a separate anonymous request context.
async function setPublication(
  request: APIRequestContext,
  owner: ProfileOwner,
  revision: number,
  publish: boolean,
  password?: string,
) {
  const operation = password ? "publish_portfolio_with_password" : "set_portfolio_publication";
  const result = await request.post(`${fixtureUrl}/rest/v1/rpc/${operation}`, {
    data: {
      expected_revision: revision,
      password_digest: password ? await hashPortfolioPassword(password) : undefined,
      profile_id: owner.profileId,
      publish,
    },
    headers: { authorization: `Bearer ${fixtureToken(owner)}` },
  });
  await expect(result).toBeOK();
}

async function expectRedirect(request: APIRequestContext, from: string, to: string, status = 307) {
  const result = await request.get(studioUrl + from, direct);
  expect(result.status(), from).toBe(status);
  expect(new URL(result.headers().location ?? "", result.url()).href).toBe(studioUrl + to);
}

test.describe("Studio visitor routes", () => {
  test("published URLs stay on Studio with the builder enabled or disabled", async ({
    page,
    request,
    seedOwner,
  }) => {
    const owner = await seedOwner("publication");
    const path = `/${owner.username}`;
    await setPublication(request, owner, 1, true);
    for (const origin of [studioUrl, builderOff]) {
      const result = await page.goto(origin + path);
      expect(result?.status()).toBe(200);
      await expect(page).toHaveURL(origin + path);
      await expect(page.locator('link[rel="canonical"]')).toHaveAttribute("href", studioUrl + path);
      await expect(page.getByRole("heading", { level: 1 })).toContainText("Publication Owner");
      await expect(page.getByText("Confidential project")).toHaveCount(0);
      for (const suffix of ["/missing-page", "/access", "/chat"]) {
        expect((await request.get(origin + path + suffix, direct)).status(), suffix).toBe(404);
      }
    }

    await expectRedirect(request, `/s${path}`, path);
    await expectRedirect(request, `/p/${owner.profileId}`, `/portfolios/${owner.profileId}`);
    await expectRedirect(request, `/portfolios/${owner.profileId}`, path);
    const pdf = await request.get(`${studioUrl}/p/${owner.profileId}/cv.pdf`);
    await expect(pdf).toBeOK();
    expect(pdf.headers()["content-type"]).toContain("application/pdf");
    expect(await (await request.get(`${studioUrl}/sitemap.xml`)).text()).toContain(
      `<loc>${studioUrl}${path}</loc>`,
    );
  });

  test("unlisted snapshots retain aliases only until withdrawal", async ({
    page,
    request,
    seedOwner,
  }) => {
    const owner = await seedOwner("publication", {
      document: { publicationVisibility: "unlisted" },
    });
    const path = `/${owner.username}`;
    await setPublication(request, owner, 1, true);
    await page.goto(studioUrl + path);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    const sitemap = await request.get(`${studioUrl}/sitemap.xml`);
    await expect(sitemap).toBeOK();
    expect(await sitemap.text()).not.toContain(path);
    const change = await request.patch(
      `${fixtureUrl}/rest/v1/portfolio_profiles?id=eq.${owner.profileId}&revision=eq.1`,
      {
        data: { revision: 2, username: `${owner.username}-next` },
        headers: { authorization: `Bearer ${fixtureToken(owner)}` },
      },
    );
    await expect(change).toBeOK();
    expect((await request.get(studioUrl + path, direct)).status()).toBe(200);
    expect((await request.get(`${studioUrl}${path}-next`, direct)).status()).toBe(404);
    await setPublication(request, owner, 2, true);
    for (const suffix of snapshots) {
      await expectRedirect(request, path + suffix, `${path}-next${suffix}`, 308);
    }
    await setPublication(request, owner, 2, false);
    for (const handle of [path, `${path}-next`]) {
      for (const suffix of snapshots) {
        expect((await request.get(studioUrl + handle + suffix, direct)).status(), suffix).toBe(404);
      }
    }
  });

  test("protected outputs require a current grant and never expose chat", async ({
    page,
    request,
    seedOwner,
  }) => {
    const owner = await seedOwner("protected");
    const password = "fictional-example-unlock";
    const url = `${studioUrl}/${owner.username}`;
    await setPublication(request, owner, 1, true, password);
    await page.goto(url);
    await expect(page).toHaveURL(`${url}/access`);
    await expect(page.getByText("Protected Fictional Owner")).toHaveCount(0);
    for (const suffix of ["/cv.pdf", "/share.png", "/icon.svg", "/chat"]) {
      expect((await page.request.get(url + suffix, direct)).status(), suffix).toBe(404);
    }
    await page.getByLabel("Portfolio password").fill(password);
    await page.getByRole("button", { name: "Unlock portfolio" }).click();
    await expect(page).toHaveURL(url);
    await expect(await page.request.get(`${url}/cv.pdf`)).toBeOK();
    expect((await page.request.get(`${url}/chat`)).status()).toBe(404);
    await setPublication(request, owner, 1, true, password);
    expect((await page.request.get(`${url}/cv.pdf`)).status()).toBe(404);
    await page.reload();
    await expect(page).toHaveURL(`${url}/access`);
  });
});

test.describe("Studio access and fallback", () => {
  test("the new app requires its own login and Studio remains reachable offline", async ({
    context,
    page,
    request,
    seedOwner,
  }) => {
    const owner = await seedOwner("publication");
    const path = `/${owner.username}/edit`;
    await expectRedirect(request, path, "/login");
    await expectRedirect(request, `/${owner.username}/review`, "/login");
    await setPublication(request, owner, 1, true);
    await signInAs(context, owner, studioUrl);
    await page.goto(`${studioUrl}/${owner.username}`);
    const edit = page.getByRole("link", { name: "Edit my CV" });
    await expect(edit).toHaveAttribute("href", path);

    // The test adapter reads only the Studio session. Leave the existing page intact.
    const cookies = await context.cookies(studioUrl);
    const fallback = { studio: studioUrl + path };
    expect(await ownerHandoff(cookies)).toEqual(fallback);
    expect(await ownerHandoff(cookies, { enabled: true })).toEqual(fallback);
    const links = await ownerHandoff(cookies, enabled);
    expect(links).toEqual({ ...fallback, portfolio: `${portfolioUrl}/start` });
    if (!links?.portfolio) throw new Error("Missing optional fixture destination");
    const handoff = await context.newPage();
    await handoff.goto(links.portfolio);
    await expect(handoff).toHaveURL(/^http:\/\/127\.0\.0\.1:3102\/login(?:\?|$)/);
    await signInAs(context, owner);
    await handoff.goto(links.portfolio);
    await expect(handoff).toHaveURL(portfolioUrl + path);
    await handoff.close();

    await context.route(`${portfolioUrl}/**`, (route) => route.abort("connectionrefused"));
    expect(await ownerHandoff(cookies, { ...enabled, enabled: false })).toEqual(fallback);
    await edit.click();
    await expect(page).toHaveURL(studioUrl + path);
    const editButton = page.getByRole("button", { exact: true, name: "Edit" });
    const name = page.getByRole("textbox", { exact: true, name: "Full name" });
    await expect(name.or(editButton).first()).toBeVisible();
    if (await editButton.isVisible()) await editButton.click();
    await expect(name).toHaveValue("Publication Owner");
    await name.fill("Private fallback owner");
    await page.getByRole("button", { exact: true, name: "Save changes" }).click();
    await expect(page.getByText(/Saved privately/).first()).toBeVisible();
    const publicPage = await request.get(`${studioUrl}/${owner.username}`);
    const body = await publicPage.text();
    expect(body).toContain("Publication Owner");
    expect(body).not.toContain("Private fallback owner");
  });

  test("managers retain separate Studio access without another owner's draft", async ({
    context,
    seedOwner,
  }) => {
    const owner = await seedOwner("publication");
    const manager = await seedOwner("manager");
    const management = `${studioUrl}/studio/portfolios`;
    await signInAs(context, owner, studioUrl);
    expect((await context.request.get(management, direct)).status()).toBe(404);
    await signInAs(context, manager, studioUrl);
    expect(await ownerHandoff(await context.cookies(studioUrl), enabled)).toBeNull();
    await expect(await context.request.get(management, direct)).toBeOK();
    const result = await context.request.get(`${management}/${owner.profileId}`, direct);
    expect(result.status()).toBe(404);
    expect(await result.text()).not.toContain("Publication Owner");
  });
});
