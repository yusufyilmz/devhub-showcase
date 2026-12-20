import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@internal/lib/services/pageforge-drafts";

import { applyStarter, manageSitePage, saveSiteSettings } from "./actions";

const mocks = vi.hoisted(() => ({ applyTemplate: vi.fn(), requireBuilder: vi.fn() }));

vi.mock("@/features/pageforge/access/builder-access", () => ({
  requirePageForgeBuilder: mocks.requireBuilder,
}));

const requestId = "10000000-0000-4000-8000-000000000003";
const key = "agency@1";

function starterForm() {
  const form = new FormData();
  form.set("title", "Fictional studio");
  form.set("handle", "fixture-agency");
  form.set("requestId", requestId);
  form.append("page", "intro");
  form.append("page", "work");
  form.set("home", "work");
  return form;
}

describe("Site Builder rename", () => {
  it("returns to the current editor on a conflict without retrying an unguarded rename", async () => {
    const siteId = "10000000-0000-4000-8000-000000000001";
    const pageId = "10000000-0000-4000-8000-000000000002";
    const managePage = vi.fn().mockRejectedValue(new PageForgePersistenceError("40001"));
    mocks.requireBuilder.mockResolvedValue({
      managePage,
      readBuilderRecord: async () => ({ basePageRevision: 7, revision: 3 }),
      readPreview: async () => ({ revision: 7 }),
    });
    const form = new FormData();
    form.set("title", "Field notes");
    form.set("slug", "field-notes");
    await expect(manageSitePage(siteId, "rename", pageId, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId};`),
    });
    expect(managePage).toHaveBeenCalledTimes(1);
  });

  it.each([null, { basePageRevision: 7, revision: 3 }])(
    "guards the page and any saved design against a concurrent edit (%j)",
    async (design) => {
      const siteId = "10000000-0000-4000-8000-000000000001";
      const pageId = "10000000-0000-4000-8000-000000000002";
      const managePage = vi.fn().mockResolvedValue(pageId);
      const readBuilderRecord = vi.fn().mockResolvedValue(design);
      const readPreview = vi.fn().mockResolvedValue({ revision: 7 });
      mocks.requireBuilder.mockResolvedValue({ managePage, readBuilderRecord, readPreview });
      const form = new FormData();
      form.set("title", "Field notes");
      form.set("slug", "field-notes");
      await expect(manageSitePage(siteId, "rename", pageId, form)).rejects.toMatchObject({
        digest: expect.stringContaining(`/studio/sites/${siteId};`),
      });
      expect(readPreview).toHaveBeenCalledWith({ pageId, siteId });
      expect(readBuilderRecord).toHaveBeenCalledWith({ kind: "page", recordId: pageId, siteId });
      expect(managePage).toHaveBeenCalledExactlyOnceWith(siteId, "rename", {
        expectedBuilderRevision: design?.revision,
        expectedRevision: 7,
        pageId,
        slug: "field-notes",
        title: "Field notes",
      });
    },
  );
});

describe("applyStarter", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate });
  });

  it("opens the persisted page for a single-page starter even on a retry", async () => {
    const siteId = "10000000-0000-4000-8000-000000000001";
    const pageId = "10000000-0000-4000-8000-000000000002";
    const listPages = vi.fn().mockResolvedValue([{ id: pageId }]);
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate, listPages });
    mocks.applyTemplate.mockResolvedValue(siteId);
    const form = starterForm();
    form.set("page", "intro");
    form.set("home", "intro");
    await expect(applyStarter("saas-minimal@1", "save", form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId}/pages/${pageId}`),
    });
    expect(listPages).toHaveBeenCalledWith(siteId);
    listPages.mockRejectedValueOnce(new Error("offline"));
    await expect(applyStarter("saas-minimal@1", null, form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${siteId};`),
    });
  });

  it.each([
    ["23505", "duplicate"],
    ["PFG01", "capacity"],
    ["PFG02", "paused"],
    ["58000", "save"],
  ])("returns specific feedback for persistence code %s", async (code, feedback) => {
    mocks.applyTemplate.mockRejectedValueOnce(new PageForgePersistenceError(code));
    await expect(applyStarter(key, null, starterForm())).resolves.toBe(feedback);
  });

  it.each([
    ["title", " ", "title"],
    ["handle", "studio", "handle"],
    ["home", "contact", "pages"],
  ])("reports an invalid %s before attempting persistence", async (field, value, feedback) => {
    const form = starterForm();
    form.set(field, value);
    await expect(applyStarter(key, null, form)).resolves.toBe(feedback);
    expect(mocks.applyTemplate).not.toHaveBeenCalled();
  });

  it("uses the bound version and retries the same selection and request", async () => {
    const id = "10000000-0000-4000-8000-000000000001";
    mocks.applyTemplate.mockRejectedValueOnce(new PageForgePersistenceError("58000"));
    mocks.applyTemplate.mockResolvedValueOnce(id);
    const form = starterForm();
    form.set("template", "agency@999");

    await expect(applyStarter(key, null, form)).resolves.toBe("save");
    await expect(applyStarter(key, "save", form)).rejects.toMatchObject({
      digest: expect.stringContaining(`/studio/sites/${id}`),
    });
    const selection = {
      choices: ["intro", "work"],
      handle: "fixture-agency",
      home: "work",
      key,
      title: "Fictional studio",
    };
    for (const [version, handle, draft, siteId, request] of mocks.applyTemplate.mock.calls) {
      expect(version).toBe(key);
      expect(handle).toBe(selection.handle);
      expect(draft.settings.title).toBe(selection.title);
      expect(draft.pages).toHaveLength(2);
      expect(draft.settings.homePageId).toBe(draft.pages[1].id);
      expect(siteId).toBeUndefined();
      expect(request).toEqual({ id: requestId, selection });
    }
  });
});

describe("Site appearance", () => {
  it("saves only validated choices and preserves legacy submissions", async () => {
    const updateSiteSettings = vi.fn();
    const settings = { appearance: { font: "mono" }, theme: "light" };
    mocks.requireBuilder.mockResolvedValue({
      readSite: async () => ({ settings }),
      updateSiteSettings,
    });
    const form = new FormData();
    for (const [key, value] of Object.entries({
      footer: "",
      homePageId: "",
      language: "en",
      navigation: "",
      theme: "dark",
      title: "Studio",
    }))
      form.set(key, value);
    const submit = () =>
      expect(saveSiteSettings(requestId, form)).rejects.toMatchObject({
        digest: expect.stringContaining("/studio/sites/"),
      });
    await submit();
    expect(updateSiteSettings).toHaveBeenLastCalledWith(
      requestId,
      expect.objectContaining({ appearance: settings.appearance }),
    );
    form.set("appearance", JSON.stringify({ brand: "copper", font: "serif", theme: "paper" }));
    await submit();
    expect(updateSiteSettings).toHaveBeenLastCalledWith(
      requestId,
      expect.objectContaining({
        appearance: { brand: "copper", font: "serif", theme: "paper" },
        theme: "dark",
      }),
    );
    for (const value of ['{"mode":"dark"}', '{"font":"url()"}', "invalid"]) {
      form.set("appearance", value);
      await submit();
    }
    expect(updateSiteSettings).toHaveBeenCalledTimes(2);
    form.set("appearance", "{}");
    await submit();
    expect(updateSiteSettings.mock.lastCall?.[1].appearance).toBeUndefined();
  });
});
