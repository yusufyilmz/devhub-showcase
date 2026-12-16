import { beforeEach, describe, expect, it, vi } from "vitest";

import { companionEdit } from "./companion-edit";

const mock = vi.hoisted(() => ({
  account: vi.fn(),
  billing: vi.fn(),
  builder: vi.fn(),
  manage: vi.fn(),
  page: vi.fn(),
  save: vi.fn(),
  sections: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/features/auth/get-auth", () => ({ requireWorkspace: mock.workspace }));
vi.mock("@/env", () => ({ env: { PAGEFORGE_BUILDER: "true", SUPABASE_SERVICE_ROLE_KEY: "test" } }));
vi.mock("@shared/billing/server", () => ({ readAccountBillingSummary: mock.billing }));
vi.mock("@shared/lib/services/account-preferences", () => ({
  readAccountPreferenceRows: mock.account,
  writeAccountPreferences: mock.save,
}));
vi.mock("@shared/lib/services/pageforge-drafts", () => ({
  getPageForgeDrafts: async () => ({
    listPages: async () => [{ id: "page", slug: "work", title: "Work" }],
    listSites: async () => [
      { handle: "alex", id: "site", settings: { homePageId: "home", title: "Alex" } },
    ],
    managePage: mock.manage,
    readBuilderRecord: mock.builder,
    readPage: mock.page,
    saveEdits: mock.sections,
  }),
}));
const input = { message: "Delete page alex/work", profileId: "mine" };
const page = {
  document: { placements: [{ id: "placement", sectionId: "section" }], title: "Work" },
  revision: 2,
  sections: [
    {
      document: { body: "My job", heading: "Intro", kind: "text", schemaVersion: 1 },
      id: "section",
    },
  ],
  slug: "work",
};
describe("reviewed companion edits", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mock.builder.mockResolvedValue(null);
    mock.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "mine" }),
      user: { id: "alex" },
    });
    mock.billing.mockResolvedValue({
      assignedProfileId: "mine",
      limits: { studio_assistant: 10 },
      plan: "pro",
      usage: { studio_assistant: 1 },
    });
    mock.account.mockResolvedValue({ accountId: "alex", entries: [] });
    mock.save.mockResolvedValue("saved");
    mock.page.mockResolvedValue(page);
  });
  it("names the page and children and requires explicit confirmation", async () => {
    const preview = await companionEdit(input);
    expect(preview).toMatchObject({
      destructive: true,
      kind: "preview",
      summary: expect.stringMatching(/Work.*Intro/s),
    });
    if (preview.kind !== "preview") throw new Error();
    expect(mock.manage).not.toHaveBeenCalled();
    await companionEdit({ ...input, confirm: false, ticket: preview.ticket });
    expect(mock.manage).not.toHaveBeenCalled();
    const applied = await companionEdit({ ...input, confirm: true, ticket: preview.ticket });
    expect(applied.kind).toBe("applied");
    expect(mock.manage).toHaveBeenCalledWith(
      "site",
      "archive",
      expect.objectContaining({ expectedRevision: 2, pageId: "page" }),
    );
  });
  it("rejects changed targets, stale revisions, different accounts and expired Pro", async () => {
    const preview = await companionEdit(input);
    if (preview.kind !== "preview") throw new Error();
    const apply = { ...input, confirm: true, ticket: preview.ticket };
    await companionEdit({ ...apply, message: "Rename page alex/work to Secret" });
    mock.page.mockResolvedValueOnce({ ...page, revision: 3 });
    await companionEdit(apply);
    mock.workspace.mockResolvedValueOnce({
      readProfile: async () => ({ id: "mine" }),
      user: { id: "other" },
    });
    await companionEdit(apply);
    mock.billing.mockResolvedValue({ plan: "free" });
    expect(await companionEdit(apply)).toMatchObject({ kind: "denied" });
    expect(mock.manage).not.toHaveBeenCalled();
  });
  it("previews a theme change before saving it to the verified account", async () => {
    const command = { ...input, message: "Switch to dark theme" };
    const preview = await companionEdit(command);
    if (preview.kind !== "preview") throw new Error();
    expect(mock.save).not.toHaveBeenCalled();
    await companionEdit({ ...command, confirm: true, ticket: preview.ticket });
    expect(mock.save).toHaveBeenCalledWith([["mode", "dark"]], "alex");
  });
  it.each([
    ["Move companion right", "layout:studio", { x: 1, y: 1 }],
    ["Resize companion 100", "layout:studio", { size: 100, x: 1, y: 1 }],
    ["Disable companion tips", "tips:studio", false],
    ["Set language tr", "locale", "tr"],
  ])("saves %s only after review", async (message, key, value) => {
    const command = { ...input, message };
    const preview = await companionEdit(command);
    if (preview.kind !== "preview") throw new Error();
    expect(mock.save).not.toHaveBeenCalled();
    await companionEdit({ ...command, confirm: true, ticket: preview.ticket });
    expect(mock.save).toHaveBeenCalledWith([[key, value]], "alex");
  });
  it("rejects out-of-range preferences", async () => {
    expect((await companionEdit({ ...input, message: "Resize companion 400" })).kind).toBe(
      "unavailable",
    );
    expect(mock.save).not.toHaveBeenCalled();
  });
  it("edits a placement only in the named page and guards its revision", async () => {
    const command = { ...input, message: "Update section alex/work #1 to New intro" };
    const preview = await companionEdit(command);
    if (preview.kind !== "preview") throw new Error();
    await companionEdit({ ...command, confirm: true, ticket: preview.ticket });
    expect(mock.sections).toHaveBeenCalledWith(
      { pageId: "page", siteId: "site" },
      expect.objectContaining({
        expectedRevision: 2,
        operations: [
          expect.objectContaining({
            placementId: "placement",
            section: expect.objectContaining({ body: "My job", heading: "New intro" }),
            type: "edit",
          }),
        ],
      }),
      "companion",
    );
  });

  it.each([
    "Add section alex/work titled Intro",
    "Update section alex/work #1 to About",
    "Delete section alex/work #1",
    "Rename page alex/work to Jobs",
    input.message,
  ])("redirects saved design changes to the builder: %s", async (message) => {
    mock.builder.mockResolvedValue({ basePageRevision: 1, revision: 4 });
    expect(await companionEdit({ ...input, message })).toMatchObject({
      kind: "clarify",
      summary: expect.stringContaining("Page Builder"),
    });
    expect(mock.builder).toHaveBeenCalledWith({ kind: "page", recordId: "page", siteId: "site" });
    expect(mock.page).not.toHaveBeenCalled();
    expect(mock.sections).not.toHaveBeenCalled();
    expect(mock.manage).not.toHaveBeenCalled();
  });
  it("refuses confirmation when a design was saved after preview", async () => {
    const command = { ...input, message: "Add section alex/work titled Hello" };
    const review = await companionEdit(command);
    if (review.kind !== "preview") throw new Error();
    mock.builder.mockResolvedValue({ basePageRevision: 2, revision: 1 });
    expect((await companionEdit({ ...command, confirm: true, ticket: review.ticket })).kind).toBe(
      "clarify",
    );
    expect(mock.sections).not.toHaveBeenCalled();
  });
  it("fails closed when the design cannot be checked", async () => {
    mock.builder.mockRejectedValue(new Error());
    expect((await companionEdit(input)).kind).toBe("unavailable");
    expect(mock.page).not.toHaveBeenCalled();
  });
});
