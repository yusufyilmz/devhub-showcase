import { randomUUID } from "node:crypto";

import { expect, fixtureToken, fixtureUrl, studioUrl, test } from "../fixtures";

test("only the enabled Studio server resolves published PageForge routes and aliases", async ({
  request,
  seedOwner,
}) => {
  const owner = await seedOwner("handle");
  const headers = { authorization: `Bearer ${fixtureToken(owner)}` };
  const rpc = async (name: string, data: object) => {
    const response = await request.post(`${fixtureUrl}/rest/v1/rpc/${name}`, { data, headers });
    await expect(response).toBeOK();
    return response.json();
  };

  const handle = `studio-${owner.ownerId.slice(0, 8)}`;
  const site = await rpc("pageforge_allocate", {
    input: {
      handle,
      settings: {
        homePageId: null,
        navigation: [],
        schemaVersion: 1,
        theme: "system",
        title: "Fictional studio",
      },
    },
    operation: "site",
    request_id: randomUUID(),
  });
  const createPage = (slug: string, title: string) =>
    rpc("manage_site_page", {
      operation: "create",
      page_slug: slug,
      page_title: title,
      target_site: site,
    });
  const home = await createPage("home", "Studio home");
  const hero = randomUUID();
  await rpc("save_site_page", {
    edit_request: { operation: "studio-compatibility" },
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
      title: "Studio home",
    },
    next_sections: [
      { document: { heading: "Fictional studio", kind: "hero", schemaVersion: 1 }, id: hero },
    ],
    target_page: home,
    target_site: site,
  });
  const about = await createPage("about", "Studio biography");
  await createPage("notes", "Private notes");
  for (const page of [home, about]) {
    const review = await rpc("pageforge_release_review", { target_site: site });
    expect(review.pages).toContainEqual(
      expect.objectContaining({ audience: "private", id: page, included: false }),
    );
    await rpc("pageforge_set_page_audience", {
      page_audience: "public",
      review_token: review.token,
      target_page: page,
      target_site: site,
    });
  }
  const change = async (kind: "publish" | "withdraw") => {
    const review = await rpc("pageforge_release_review", { target_site: site });
    await rpc("pageforge_change_release", {
      change_kind: kind,
      change_request: randomUUID(),
      review_token: review.token,
      target_site: site,
    });
  };
  const url = `${studioUrl}/${handle}`;
  const direct = { maxRedirects: 0 };
  expect((await request.get(url, direct)).status()).toBe(404);
  await change("publish");
  for (const [suffix, content] of [
    ["", "Fictional studio"],
    ["/about", "Studio biography"],
  ] as const) {
    const live = await request.get(url + suffix, direct);
    await expect(live).toBeOK();
    expect(await live.text()).toContain(content);
    const disabled = await request.get(`http://localhost:3103/${handle}${suffix}`, direct);
    expect(disabled.status()).toBe(404);
  }
  expect((await request.get(`${url}/notes`, direct)).status()).toBe(404);
  expect((await request.get(`${url}/missing`, direct)).status()).toBe(404);
  const old = await request.get(`${studioUrl}/s/${handle}/about`, direct);
  expect(old.status()).toBe(307);
  expect(new URL(old.headers().location ?? "", old.url()).href).toBe(`${url}/about`);
  await change("withdraw");
  expect((await request.get(`${url}/about`, direct)).status()).toBe(404);
});
