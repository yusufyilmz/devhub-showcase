import { beforeEach, describe, expect, it, vi } from "vitest";

import { PageForgePersistenceError } from "@shared/lib/services/pageforge-drafts";

import { applyStarter } from "./actions";

const mocks = vi.hoisted(() => ({ applyTemplate: vi.fn(), requireBuilder: vi.fn() }));

vi.mock("@/services/pageforge/builder-access", () => ({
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

describe("applyStarter", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.requireBuilder.mockResolvedValue({ applyTemplate: mocks.applyTemplate });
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
