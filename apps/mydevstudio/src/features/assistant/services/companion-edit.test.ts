import { beforeEach, describe, expect, it, vi } from "vitest";

import { companionEdit } from "./companion-edit";

const mock = vi.hoisted(() => ({
  account: vi.fn(),
  billing: vi.fn(),
  builder: vi.fn(),
  manage: vi.fn(),
  page: vi.fn(),
  save: vi.fn(),
  saveBuilder: vi.fn(),
  sections: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mock.workspace }));
vi.mock("@/env", () => ({ env: { PAGEFORGE_BUILDER: "true", SUPABASE_SERVICE_ROLE_KEY: "test" } }));
vi.mock("@/features/billing/services/server", () => ({ readAccountBillingSummary: mock.billing }));
vi.mock("@internal/lib/services/account-preferences", () => ({
  readAccountPreferenceRows: mock.account,
  writeAccountPreferences: mock.save,
}));
vi.mock("@internal/lib/services/pageforge-drafts", () => ({
  getPageForgeDrafts: async () => ({
    listPages: async () => [{ id: "page", slug: "work", title: "Work" }],
    listSites: async () => [
      { handle: "alex", id: "site", settings: { homePageId: "home", title: "Alex" } },
    ],
    managePage: mock.manage,
    readBuilderRecord: mock.builder,
    readPage: mock.page,
    saveBuilderRecord: mock.saveBuilder,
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
const key = crypto.randomUUID();
const snapshot = {
  basePageRevision: 2,
  record: {
    kind: "page",
    page: {
      document: {
        groups: [
          {
            id: crypto.randomUUID(),
            slots: [
              {
                id: crypto.randomUUID(),
                placements: [
                  {
                    id: crypto.randomUUID(),
                    presentation: { surface: "plain", variant: "composition", width: "contained" },
                    sectionId: key,
                    visible: true,
                  },
                ],
              },
            ],
          },
        ],
        schemaVersion: 2,
        title: "Design title",
      },
      sections: [
        {
          document: {
            content: [],
            header: { title: "Saved heading" },
            kind: "composition",
            schemaVersion: 2,
          },
          id: key,
        },
      ],
    },
    schemaVersion: 1,
  },
  revision: 4,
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
    ["Add section alex/work titled Intro", 2],
    ["Update section alex/work #1 to About", 1],
    ["Delete section alex/work #1", 0],
  ] as const)("saves the reviewed design for %s", async (message, count) => {
    mock.builder.mockResolvedValue(snapshot);
    const review = await companionEdit({ ...input, message });
    if (review.kind !== "preview") throw new Error("Missing preview");
    expect(mock.saveBuilder).not.toHaveBeenCalled();
    const result = await companionEdit({ ...input, confirm: true, message, ticket: review.ticket });
    expect(result.kind).toBe("applied");
    const write = mock.saveBuilder.mock.calls[0]?.[0];
    expect(write).toMatchObject({
      basePageRevision: 2,
      expectedRevision: 4,
      recordId: "page",
      siteId: "site",
    });
    expect(write.record.page.sections).toHaveLength(count);
    expect(write.record.page.document.groups).toHaveLength(count);
    if (count === 1) expect(write.record.page.sections[0].document.header.title).toBe("About");
    if (count === 2) expect(write.record.page.sections[1].document.header.title).toBe("Intro");
    expect(mock.sections).not.toHaveBeenCalled();
  });
  it("follows slot order and leaves hidden header content hidden when changing its title", async () => {
    const design = structuredClone(snapshot);
    const { document, sections } = design.record.page;
    const row = document.groups[0]!;
    const slot = structuredClone(row.slots[0]!);
    const section = structuredClone(sections[0]!);
    section.id = crypto.randomUUID();
    Object.assign(section.document.header, {
      description: "Hidden text",
      enabled: false,
      title: "First",
    });
    slot.id = crypto.randomUUID();
    slot.placements[0]!.id = crypto.randomUUID();
    slot.placements[0]!.sectionId = section.id;
    sections.push(section);
    row.slots.unshift(slot);
    mock.builder.mockResolvedValue(design);
    const message = "Update section alex/work #1 to About";
    const review = await companionEdit({ ...input, message });
    if (review.kind !== "preview") throw new Error();
    expect(review.summary).toContain("First");
    expect(review.summary).toContain("hidden");
    await companionEdit({ ...input, confirm: true, message, ticket: review.ticket });
    const written = mock.saveBuilder.mock.calls[0]?.[0].record.page;
    expect(written.document).toEqual(document);
    expect(written.sections[0]).toEqual(sections[0]);
    expect(written.sections[1].document.header).toEqual({
      description: "Hidden text",
      enabled: false,
      title: "About",
    });
  });
  it.each(["Rename page alex/work to Jobs", input.message])(
    "guards both revisions for %s",
    async (message) => {
      mock.builder.mockResolvedValue(snapshot);
      const review = await companionEdit({ ...input, message });
      if (review.kind !== "preview") throw new Error();
      expect(review.summary).toContain("Design title");
      if (message === input.message) expect(review.summary).toContain("Saved heading");
      await companionEdit({ ...input, confirm: true, message, ticket: review.ticket });
      expect(mock.manage).toHaveBeenCalledWith(
        "site",
        message === input.message ? "archive" : "rename",
        expect.objectContaining({ expectedBuilderRevision: 4, expectedRevision: 2 }),
      );
    },
  );
  it("denies stale designs and invalidates a ticket when only the design revision changes", async () => {
    mock.builder.mockResolvedValue(snapshot);
    const review = await companionEdit(input);
    if (review.kind !== "preview") throw new Error();
    mock.builder.mockResolvedValue({ ...snapshot, revision: 5 });
    expect((await companionEdit({ ...input, confirm: true, ticket: review.ticket })).kind).toBe(
      "denied",
    );
    mock.builder.mockResolvedValue({ ...snapshot, basePageRevision: 1 });
    expect((await companionEdit(input)).kind).toBe("clarify");
    expect(mock.manage).not.toHaveBeenCalled();
  });
  it("refuses confirmation when a design was saved after preview", async () => {
    const command = { ...input, message: "Add section alex/work titled Hello" };
    const review = await companionEdit(command);
    if (review.kind !== "preview") throw new Error();
    mock.builder.mockResolvedValue(snapshot);
    expect((await companionEdit({ ...command, confirm: true, ticket: review.ticket })).kind).toBe(
      "denied",
    );
    expect(mock.sections).not.toHaveBeenCalled();
  });
  it("fails closed when the design cannot be checked", async () => {
    mock.builder.mockRejectedValue(new Error());
    expect((await companionEdit(input)).kind).toBe("unavailable");
    expect(mock.page).not.toHaveBeenCalled();
  });
});
