import { randomUUID } from "node:crypto";

import type { APIRequestContext, Page } from "@playwright/test";

import {
  expect,
  fixtureServerUrl,
  fixtureToken,
  type SeededOwner,
  test,
} from "../../support/fixture-owners";
import { attachReleaseEvidence } from "../../support/pageforge-audience";
import { mediaPortfolio, showroom } from "../../support/pageforge-references";

const references = ["Media portfolio", "Showroom"] as const;
type Reference = (typeof references)[number];

async function prepare(request: APIRequestContext, owner: SeededOwner, title: Reference) {
  const token = fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600);
  const rpc = async (name: string, data: Record<string, unknown>) => {
    const response = await request.post(`${fixtureServerUrl}/rest/v1/rpc/${name}`, {
      data,
      headers: { authorization: `Bearer ${token}` },
    });
    expect(response.ok(), name).toBe(true);
    return response.json();
  };
  const handle = `studio-${randomUUID().slice(0, 8)}`;
  const site: string = await rpc("pageforge_allocate", {
    input: {
      handle,
      settings: { homePageId: null, navigation: [], schemaVersion: 1, theme: "light", title },
    },
    operation: "site",
    request_id: randomUUID(),
  });
  const page: string = await rpc("pageforge_allocate", {
    input: { site, slug: "home", title },
    operation: "create",
    request_id: randomUUID(),
  });

  async function saveAndRead(payload: unknown, preset = false) {
    const target = { target_id: preset ? randomUUID() : page, target_site: site };
    await rpc("pageforge_save_builder_record", {
      ...target,
      base_page_revision: preset ? null : 1,
      expected_revision: 0,
      payload,
    });
    return rpc("pageforge_read_builder_record", {
      ...target,
      record_kind: preset ? "section-template" : "page",
    });
  }
  const design =
    title === "Showroom" ? await showroom((preset) => saveAndRead(preset, true)) : mediaPortfolio();
  const record = { kind: "page", page: design, schemaVersion: 1 };
  expect((await saveAndRead(record)).record).toEqual(record);

  const review = () => rpc("pageforge_release_review", { target_site: site });
  async function publish() {
    await rpc("pageforge_set_page_audience", {
      page_audience: "public",
      review_token: (await review()).token,
      target_page: page,
      target_site: site,
    });
    await rpc("pageforge_change_release", {
      change_kind: "publish",
      change_request: randomUUID(),
      review_token: (await review()).token,
      target_site: site,
    });
    await attachReleaseEvidence(request, owner, site, page);
  }
  return { preview: `/studio/sites/${site}/pages/${page}/preview`, publish, visitor: `/${handle}` };
}

async function checkPoster(page: Page) {
  const poster = page.locator('[data-slot="motion-poster"]');
  const video = page.locator('[data-slot="motion-background"] video');
  const play = page.getByRole("button", { name: "Play background" });
  await expect(page.getByRole("heading", { name: "New perspectives" })).toBeVisible();
  await expect(poster).toHaveAttribute("src", "/artwork/motion/tides.png");
  await expect
    .poll(() => poster.evaluate((image: HTMLImageElement) => image.naturalWidth))
    .toBeGreaterThan(0);
  await expect(video).toHaveCount(0);
  await expect(play).toHaveCount(0);
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await expect(play).toBeVisible();
  const failed = page.waitForEvent("requestfailed", {
    predicate: (request) => request.url().endsWith("/artwork/motion/tides.webm"),
  });
  await Promise.all([play.press("Enter"), failed]);
  await expect(video).toBeHidden();
  await expect(poster).toBeVisible();
}

async function checkShowroom(page: Page) {
  const lists = page.locator('[data-renderer="filtered-grid"] ul');
  await expect(lists).toHaveCount(2);
  await expect(lists.last()).toHaveAccessibleName("Studio favourites");
  for (const list of await lists.all()) {
    await expect(list.getByRole("listitem")).toHaveCount(4);
    await expect(list.getByText("Sunny lamp", { exact: true })).toBeVisible();
  }
  const [original, edited] = await lists.evaluateAll((elements) =>
    elements.map((list) => ({
      gap: Number.parseFloat(getComputedStyle(list).columnGap),
      override: list.style.gap,
    })),
  );
  if (!original || !edited) throw new Error("Missing showroom products");
  expect(original.override).toBe("");
  expect(edited.override).toBe("var(--spacing-xl)");
  expect(edited.gap).toBeGreaterThan(original.gap);
}

async function capture(page: Page, reference: Reference, view: "preview" | "release") {
  await page.evaluate(() => document.fonts.ready);
  if (reference === "Media portfolio") await checkPoster(page);
  else await checkShowroom(page);
  await test.info().attach(`${reference} · ${view} · ${test.info().project.name}`, {
    body: await page.screenshot({ animations: "disabled", fullPage: true }),
    contentType: "image/png",
  });
}

for (const reference of references) {
  test(`${reference} matches its saved preview and anonymous release`, async ({
    page,
    request,
    seedOwner,
    context,
  }) => {
    test.setTimeout(60_000);
    const draft = await prepare(request, await seedOwner("pageforge"), reference);
    await page.route("**/artwork/motion/tides.webm", (route) => route.abort());
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(draft.preview);
    await expect(page.getByRole("link", { name: "Back to editor" })).toBeVisible();
    await capture(page, reference, "preview");
    expect((await request.get(draft.visitor)).status()).toBe(404);

    await draft.publish();
    await context.clearCookies();
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto(draft.visitor);
    await expect(page.getByRole("link", { name: "Back to editor" })).toHaveCount(0);
    await capture(page, reference, "release");
  });
}
