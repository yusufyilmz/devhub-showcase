import { randomUUID } from "node:crypto";

import type { APIRequestContext } from "@playwright/test";

import {
  expect,
  fixtureServerUrl,
  fixtureToken,
  type SeededOwner,
  test,
} from "../../support/fixture-owners";

async function createDraft(request: APIRequestContext, owner: SeededOwner) {
  const token = fixtureToken(owner, Math.floor(Date.now() / 1000) + 3600);
  const headers = { authorization: `Bearer ${token}` };
  const rpc = async (name: string, input: unknown, successful = true) => {
    const response = await request.post(`${fixtureServerUrl}/rest/v1/rpc/${name}`, {
      data: input,
      headers,
    });
    const body = await response.json();
    expect(response.ok(), JSON.stringify(body)).toBe(successful);
    return body;
  };
  const home = await rpc("pageforge_allocate", {
    input: {
      settings: {
        homePageId: null,
        navigation: [],
        schemaVersion: 1,
        theme: "system",
        title: "Fictional path site",
      },
      slug: "home",
      title: "Home",
    },
    operation: "first-page",
    request_id: randomUUID(),
  });
  const pages = await request.get(
    `${fixtureServerUrl}/rest/v1/site_pages?id=eq.${home}&owner_id=eq.${owner.ownerId}&select=site_id`,
    { headers },
  );
  expect(pages.ok()).toBe(true);
  const site: string = (await pages.json())[0].site_id;
  const claim = async (handle: string) => {
    const response = await request.patch(
      `${fixtureServerUrl}/rest/v1/sites?id=eq.${site}&owner_id=eq.${owner.ownerId}`,
      { data: { handle }, headers },
    );
    const result = await response.json();
    if (response.ok()) {
      expect(result).toEqual([{ id: site }]);
      return null;
    }
    expect(response.status()).toBe(400);
    return result.code as string;
  };
  return { claim, home, rpc, site };
}

test("legacy handles and aliases stay reserved and only one owner can claim a new name", async ({
  request,
  seedOwner,
}) => {
  const first = await createDraft(request, await seedOwner("handle", { signIn: false }));
  const second = await createDraft(request, await seedOwner("handle", { signIn: false }));
  for (const handle of ["fixture-portfolio", "fixture-old-portfolio"]) {
    expect(await first.claim(handle)).toBe("23505");
  }
  expect(await first.claim("studio")).toBe("23514");

  // Overlap requests from two owners. PGlite still serializes their database transactions.
  const handle = `claim-${randomUUID().slice(0, 8)}`;
  const outcomes = await Promise.all([first.claim(handle), second.claim(handle)]);
  expect(outcomes).toEqual(expect.arrayContaining([null, "23505"]));
  const [winner, loser] = outcomes[0] === null ? [first, second] : [second, first];
  expect(await winner.claim(`${handle}-renamed`)).toBeNull();
  expect(await loser.claim(handle)).toBe("23505");
  expect(await loser.claim(`${handle}-renamed`)).toBe("23505");
  expect(await loser.claim(`${handle}-other`)).toBeNull();
});

test("published authored pages own optional app paths and retain aliases without exposing drafts", async ({
  page,
  request,
  seedOwner,
}) => {
  test.slow();
  const { claim, home, rpc, site } = await createDraft(request, await seedOwner("handle"));
  const editor = `/studio/sites/${site}/pages/${home}`;
  await page.goto(editor);
  await expect(page.getByRole("heading", { name: /Page design · Home/ })).toBeVisible();

  const handle = `path-${randomUUID().slice(0, 8)}`;
  expect(await claim(handle)).toBeNull();
  const hero = randomUUID();
  await rpc("save_site_page", {
    edit_request: { operation: "path-fixture" },
    edit_request_id: randomUUID(),
    expected_revision: 1,
    next_document: {
      layout: "flow",
      placements: [
        {
          id: hero,
          presentation: { surface: "plain", variant: "stacked", width: "contained" },
          region: "hero",
          sectionId: hero,
          visible: true,
        },
      ],
      schemaVersion: 1,
      title: "Home",
    },
    next_sections: [
      { document: { heading: "Fictional path site", kind: "hero", schemaVersion: 1 }, id: hero },
    ],
    target_page: home,
    target_site: site,
  });
  const contentPage = await rpc("manage_site_page", {
    operation: "create",
    page_slug: "calendar",
    page_title: "Authored calendar",
    target_site: site,
  });
  expect((await request.get(`/${handle}/calendar`)).status()).toBe(404);
  for (const target of [home, contentPage]) {
    const review = await rpc("pageforge_release_review", { target_site: site });
    await rpc("pageforge_set_page_audience", {
      page_audience: "public",
      review_token: review.token,
      target_page: target,
      target_site: site,
    });
  }
  for (const slug of ["calendar", "tasks", "fitness", "boards", "assistant", "jobs"]) {
    await rpc("manage_site_page", {
      operation: "rename",
      page_slug: slug,
      page_title: `Authored ${slug}`,
      target_page: contentPage,
      target_site: site,
    });
    const review = await rpc("pageforge_release_review", { target_site: site });
    await rpc("pageforge_change_release", {
      change_kind: "publish",
      change_request: randomUUID(),
      review_token: review.token,
      target_site: site,
    });
    const published = await request.get(`/${handle}/${slug}`);
    expect(published.status()).toBe(200);
    const html = await published.text();
    expect(html).toContain(`Authored ${slug}`);
    expect(html.match(/<html[^>]*>/)?.[0]).not.toContain('data-theme="platform"');
    expect((await request.get(`/${handle}/missing-app`)).status()).toBe(404);
  }
  // A published site keeps one `main` and gets no MyStudio header.
  await page.goto(`/${handle}/jobs`);
  await expect(page.locator("main")).toHaveCount(1);
  await expect(page.getByRole("banner")).toHaveCount(0);
  const collection = (slug: string, successful: boolean) =>
    rpc(
      "pageforge_write_collection",
      {
        collection_slug: slug,
        expected_revision: 0,
        input: { kind: "post", pageIds: [], title: "News" },
        target_site: site,
      },
      successful,
    );
  // Both the live page and its previous path block new collections.
  for (const slug of ["jobs", "calendar"]) {
    expect((await collection(slug, false)).code).toBe("23505");
  }
  await collection("news", true);
  for (const slug of ["calendar", "news", "edit"]) {
    const duplicate = await rpc(
      "manage_site_page",
      { operation: "create", page_slug: slug, page_title: "Another page", target_site: site },
      false,
    );
    expect(duplicate.code).toBe("23505");
  }

  const beforeRename = await rpc("pageforge_release_review", { target_site: site });
  const renamed = `${handle}-renamed`;
  expect(await claim(renamed)).toBeNull();
  const stale = await rpc(
    "pageforge_change_release",
    {
      change_kind: "publish",
      change_request: randomUUID(),
      review_token: beforeRename.token,
      target_site: site,
    },
    false,
  );
  expect(stale.code).toBe("40001");
  await rpc("manage_site_page", {
    operation: "rename",
    page_slug: "draft-only",
    page_title: "Unpublished title",
    target_page: contentPage,
    target_site: site,
  });

  await page.goto(`/${handle}/studio`);
  await expect(page).toHaveURL(`/studio/sites/${site}`);
  await page.getByRole("link", { exact: true, name: "Home" }).click();
  await expect(page).toHaveURL(editor);
  for (const path of [
    `/${handle}/calendar`,
    `/${handle}/jobs`,
    `/${renamed}/calendar`,
    `/s/${renamed}/jobs`,
  ]) {
    const alias = await request.get(path, { maxRedirects: 0 });
    expect(alias.status()).toBe(307);
    const location = alias.headers().location;
    if (!location) throw new Error("Missing canonical redirect");
    expect(new URL(location, alias.url()).pathname).toBe(`/${renamed}/jobs`);
  }
  const live = await request.get(`/${renamed}/jobs`, { maxRedirects: 0 });
  expect(live.status()).toBe(200);
  const html = await live.text();
  expect(html).toContain("Authored jobs");
  expect(html).not.toContain("Unpublished title");
  for (const name of [handle, renamed]) {
    expect((await request.get(`/${name}/draft-only`, { maxRedirects: 0 })).status()).toBe(404);
  }

  await page.goto(`/studio/sites/${site}/pages/${contentPage}/audience`);
  await expect(page.getByText("Live now · Public")).toBeVisible();
  await page.getByRole("button", { name: "Private · Owner preview only" }).click();
  await page.getByRole("button", { name: "Save visibility change" }).click();
  await expect(page.getByText("Visibility saved to the draft.")).toBeVisible();
  expect((await request.get(`/${renamed}/jobs`)).status()).toBe(200);
  await page.getByRole("link", { name: "Review publication" }).click();
  await page.getByRole("button", { name: "Publish reviewed draft" }).click();
  await expect(page.getByRole("main").getByRole("status")).toContainText("is live");
  expect((await request.get(`/${renamed}`)).status()).toBe(200);
  for (const name of [handle, renamed]) {
    for (const slug of ["jobs", "calendar", "draft-only"]) {
      expect((await request.get(`/${name}/${slug}`, { maxRedirects: 0 })).status()).toBe(404);
    }
  }
  const review = await rpc("pageforge_release_review", { target_site: site });
  await rpc("pageforge_change_release", {
    change_kind: "withdraw",
    change_request: randomUUID(),
    review_token: review.token,
    target_site: site,
  });
  for (const name of [handle, renamed]) {
    for (const slug of ["calendar", "jobs"]) {
      expect((await request.get(`/${name}/${slug}`, { maxRedirects: 0 })).status()).toBe(404);
    }
  }
});
