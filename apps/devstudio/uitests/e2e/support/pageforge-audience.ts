import { type APIRequestContext, expect, type Page } from "@playwright/test";

import { fixtureServerUrl, fixtureToken, type SeededOwner, test } from "./fixture-owners";

/** Use only in disposable journeys that explicitly publish all fixture pages. */
export async function allowFixturePages(page: Page) {
  const publish = page.getByRole("button", { name: "Publish reviewed draft" });
  await expect(publish).toBeVisible();
  const links = page.getByRole("link", { name: /^Private · Change access for / });
  const count = await links.count();
  for (let i = 0; i < count; i++) {
    await links.first().click();
    await page.getByRole("button", { name: "Public · Visible to visitors" }).click();
    await page.getByRole("button", { name: "Save visibility change" }).click();
    await expect(page.getByText("Visibility saved to the draft.")).toBeVisible();
    await page.getByRole("link", { name: "Review publication" }).click();
    await expect(publish).toBeVisible();
    await expect(links).toHaveCount(count - i - 1);
  }
}

/** Attach only fixture identifiers and versions, never the owner's full review or its token. */
export async function attachReleaseEvidence(
  request: APIRequestContext,
  owner: SeededOwner,
  siteId: string,
  pageId: string,
) {
  const response = await request.post(`${fixtureServerUrl}/rest/v1/rpc/pageforge_release_review`, {
    data: { target_site: siteId },
    headers: {
      authorization: `Bearer ${fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600)}`,
    },
  });
  expect(response.ok()).toBe(true);
  const review = await response.json();
  const page = review.pages.find((entry: { id: string }) => entry.id === pageId);
  expect(page?.liveAudience).toBe("public");
  expect(review.history[0].id).toBe(review.active);
  await test.info().attach("Published fixture", {
    body: JSON.stringify({
      designRevision: page.builderRevision,
      handle: review.handle,
      pageId,
      pageRevision: page.revision,
      releaseId: review.active,
      releaseNumber: review.history[0].number,
      siteId,
    }),
    contentType: "application/json",
  });
}
