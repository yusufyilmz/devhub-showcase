import { randomUUID } from "node:crypto";

import { expect, test } from "@playwright/test";

test("published authored pages own optional app paths and retain aliases without exposing drafts", async ({
  request,
}, info) => {
  const owner = `43434343-4343-4343-8343-43434343434${info.project.name.startsWith("mobile") ? "1" : "0"}`;
  const token = `fixture.${Buffer.from(JSON.stringify({ exp: Math.floor(Date.now() / 1000) + 3600, sub: owner })).toString("base64url")}.signature`;
  const fixture = String(info.config.metadata.fixtureURL ?? "http://127.0.0.1:3101");
  const rpc = async (name: string, input: unknown, successful = true) => {
    const response = await request.post(`${fixture}/rest/v1/rpc/${name}`, {
      data: input,
      headers: { authorization: `Bearer ${token}` },
    });
    const body = await response.json();
    expect(response.ok(), JSON.stringify(body)).toBe(successful);
    return body;
  };
  const page = await rpc("pageforge_allocate", {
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
  const sessionHeaders = { authorization: `Bearer ${token}` };
  const pages = await request.get(
    `${fixture}/rest/v1/site_pages?id=eq.${page}&owner_id=eq.${owner}&select=site_id`,
    { headers: sessionHeaders },
  );
  const site = (await pages.json())[0].site_id;
  const handle = `path-${randomUUID().slice(0, 8)}`;
  const claim = await request.patch(`${fixture}/rest/v1/sites?id=eq.${site}&owner_id=eq.${owner}`, {
    data: { handle },
    headers: sessionHeaders,
  });
  expect(claim.ok()).toBe(true);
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
    target_page: page,
    target_site: site,
  });
  const contentPage = await rpc("manage_site_page", {
    operation: "create",
    page_slug: "calendar",
    page_title: "Authored calendar",
    target_site: site,
  });
  expect((await request.get(`/${handle}/calendar`)).status()).toBe(404);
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
    expect(html.match(/<html[^>]*>/)?.[0]).not.toContain('data-brand="platform"');
    expect((await request.get(`/${handle}/missing-app`)).status()).toBe(404);
  }
  const duplicate = await rpc(
    "manage_site_page",
    { operation: "create", page_slug: "calendar", page_title: "Another page", target_site: site },
    false,
  );
  expect(duplicate.code).toBe("23505");
  const alias = await request.get(`/${handle}/calendar`, { maxRedirects: 0 });
  expect(alias.status()).toBe(307);
  expect(alias.headers().location).toContain(`/${handle}/jobs`);
  const legacy = await request.get(`/s/${handle}/jobs`, { maxRedirects: 0 });
  expect(legacy.status()).toBe(307);
  expect(legacy.headers().location).toContain(`/${handle}/jobs`);
});
