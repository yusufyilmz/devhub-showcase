import { beforeEach, describe, expect, it, vi } from "vitest";

import { createSectionPreset } from "@internal/pageforge/sections";

import { acceptSectionCopy, proposeSectionCopy } from "./section-assistant";

const mocks = vi.hoisted(() => ({
  allow: vi.fn(),
  assets: vi.fn(),
  bill: vi.fn(),
  composition: vi.fn(),
  intro: vi.fn(),
  page: vi.fn(),
  read: vi.fn(),
  text: vi.fn(),
  workspace: vi.fn(),
}));
vi.mock("@/env", () => ({ env: { SUPABASE_SERVICE_ROLE_KEY: "local-section-test" } }));
vi.mock("@/features/auth/services/get-auth", () => ({ requireWorkspace: mocks.workspace }));
vi.mock("../access/builder-access", () => ({
  requirePageForgeBuilder: async () => ({
    listPages: async () => [],
    readBuilderRecord: mocks.read,
    readPage: mocks.page,
  }),
}));
vi.mock("@internal/lib/services/pageforge-releases", () => ({
  getPageForgeReleases: async () => ({ listAssets: mocks.assets }),
}));
vi.mock("@internal/lib/services/rate-limits", () => ({ allowStudioAssistant: mocks.allow }));
vi.mock("@/features/billing/services/server", () => ({
  createPremiumUsage: () => ({
    cancel: vi.fn(),
    finish: vi.fn(async () => undefined),
    reserve: mocks.bill,
  }),
  premiumAiConfigured: () => true,
}));
vi.mock("@internal/assistant/pageforge-proposal", () => ({
  PageForgeProposalModel: class {
    composition = mocks.composition;
    intro = mocks.intro;
    text = mocks.text;
  },
}));

const id = () => crypto.randomUUID();
const owner = id();
const scope = { base: 2, pageId: id(), siteId: id() };
const section = createSectionPreset({ kind: "services" }, id);
const original = section.document.header?.title ?? "";
const payload = {
  prompt: "Suggest a new heading",
  requestId: id(),
  revision: 3,
  selected: { id: section.id, title: original },
};
const snapshot = {
  basePageRevision: scope.base,
  record: {
    kind: "page",
    page: {
      document: { groups: [{ slots: [{ placements: [{ id: id(), sectionId: section.id }] }] }] },
      sections: [section],
    },
  },
  revision: 3,
};

describe("Section Builder copy review", () => {
  beforeEach(() => {
    vi.resetAllMocks();
    mocks.workspace.mockResolvedValue({
      readProfile: async () => ({ id: "profile" }),
      user: { id: owner },
    });
    mocks.page.mockResolvedValue({ revision: 2 });
    mocks.read.mockResolvedValue(snapshot);
    mocks.assets.mockResolvedValue([]);
    mocks.allow.mockResolvedValue(true);
    mocks.bill.mockResolvedValue(true);
    mocks.composition.mockResolvedValue({
      body: "",
      heading: "Our table",
      missingFacts: [],
      services: [],
      summary: "Shorten",
    });
  });

  it("only sends the saved heading for an edit and preserves the remaining design", async () => {
    const result = await proposeSectionCopy(scope, payload);
    expect(mocks.composition).toHaveBeenCalledWith(
      payload.prompt,
      original,
      expect.any(AbortSignal),
    );
    expect(mocks.bill).toHaveBeenCalledWith(
      owner,
      "profile",
      "studio_assistant",
      payload.requestId,
    );
    expect(JSON.stringify(result)).not.toContain("Catering");
    const approved = await acceptSectionCopy(scope, result.ticket);
    const expected = structuredClone(section);
    expected.document.header = { ...expected.document.header, title: "Our table" };
    expect(approved).toEqual(expected);
    expect(section.document.header?.title).toBe(original);
    expect(mocks.bill).toHaveBeenCalledTimes(1);
  });

  it("changes only the intro and refuses a foreign or expired review", async () => {
    const description = section.document.header?.description ?? "";
    mocks.intro.mockResolvedValue({
      body: "Open late",
      heading: original,
      missingFacts: [],
      services: [],
      summary: "Shorten",
    });
    const request = { ...payload, selected: { ...payload.selected, description } };
    const result = await proposeSectionCopy(scope, request);
    expect(mocks.intro).toHaveBeenCalledWith(
      payload.prompt,
      { description, heading: original },
      expect.any(AbortSignal),
    );
    expect(mocks.composition).not.toHaveBeenCalled();
    const expected = structuredClone(section);
    expected.document.header = { ...expected.document.header, description: "Open late" };
    expect(await acceptSectionCopy(scope, result.ticket)).toEqual(expected);
    mocks.workspace.mockResolvedValueOnce({ user: { id: id() } });
    await expect(acceptSectionCopy(scope, result.ticket)).rejects.toThrow();
    const clock = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 30 * 60_000);
    try {
      await expect(acceptSectionCopy(scope, result.ticket)).rejects.toThrow();
    } finally {
      clock.mockRestore();
    }
  });

  it("refuses a changed saved intro before billing", async () => {
    const selected = { ...payload.selected, description: "Not what is saved" };
    await expect(proposeSectionCopy(scope, { ...payload, selected })).rejects.toThrow();
    expect(mocks.bill).not.toHaveBeenCalled();
    expect(mocks.intro).not.toHaveBeenCalled();
  });

  it("changes only the chosen block text and refuses a changed one before billing", async () => {
    const card = { body: "Old", description: "Weekly", id: id(), kind: "card", title: "Lunch" };
    const source = structuredClone(section);
    source.document.content = [card as (typeof source.document.content)[number]];
    mocks.read.mockResolvedValue({
      ...snapshot,
      record: { ...snapshot.record, page: { ...snapshot.record.page, sections: [source] } },
    });
    mocks.text.mockResolvedValue({
      body: "Every Friday",
      heading: original,
      missingFacts: [],
      services: [],
      summary: "Clearer",
    });
    const text = { blockId: card.id, name: "description", value: "Weekly" };
    const request = (value: unknown) => ({
      ...payload,
      selected: { ...payload.selected, text: value },
    });

    await expect(
      proposeSectionCopy(scope, request({ ...text, value: "Not saved" })),
    ).rejects.toThrow();
    await expect(proposeSectionCopy(scope, request({ ...text, blockId: id() }))).rejects.toThrow();
    expect(mocks.bill).not.toHaveBeenCalled();

    const result = await proposeSectionCopy(scope, request(text));
    expect(mocks.text).toHaveBeenCalledWith(
      payload.prompt,
      { heading: original, label: "Subtitle", text: "Weekly" },
      3000,
      expect.any(AbortSignal),
    );
    const approved = await acceptSectionCopy(scope, result.ticket);
    expect(approved.document.content).toEqual([{ ...card, description: "Every Friday" }]);
    expect(approved.document.header).toEqual(source.document.header);
  });

  it("creates fresh editable text and services without a saved design or database mutation", async () => {
    mocks.read.mockResolvedValue(null);
    mocks.composition.mockResolvedValue({
      body: "For teams",
      heading: "Event options",
      missingFacts: ["Capacity"],
      services: [{ body: "For groups", title: "Private dining" }],
      summary: "A new section",
    });
    const result = await proposeSectionCopy(scope, {
      prompt: "Create",
      requestId: id(),
      revision: 0,
    });
    const added = await acceptSectionCopy(scope, result.ticket);
    expect(added.document.content).toMatchObject([
      { body: "For teams", kind: "text" },
      { children: [{ item: { title: "Private dining" }, kind: "service" }], kind: "group" },
    ]);
    expect(added.document.header?.title).toBe("Event options");
    expect((await acceptSectionCopy(scope, result.ticket)).id).toBe(added.id);
    expect(mocks.bill).toHaveBeenCalledTimes(1);
  });

  it("rejects foreign, changed, expired and modified reviews", async () => {
    const { ticket } = await proposeSectionCopy(scope, payload);
    mocks.workspace.mockResolvedValueOnce({ user: { id: id() } });
    await expect(acceptSectionCopy(scope, ticket)).rejects.toThrow();
    await expect(acceptSectionCopy({ ...scope, pageId: id() }, ticket)).rejects.toThrow();
    await expect(acceptSectionCopy(scope, `${ticket}x`)).rejects.toThrow();
    mocks.read.mockResolvedValueOnce({ ...snapshot, revision: 4 });
    await expect(acceptSectionCopy(scope, ticket)).rejects.toThrow();
    mocks.page.mockResolvedValueOnce({ revision: 3 });
    await expect(acceptSectionCopy(scope, ticket)).rejects.toThrow();
    const clock = vi.spyOn(Date, "now").mockReturnValue(Date.now() + 30 * 60_000);
    try {
      await expect(acceptSectionCopy(scope, ticket)).rejects.toThrow();
    } finally {
      clock.mockRestore();
    }
  });

  it("refuses unknown, changed, blocked and malformed requests before billing", async () => {
    mocks.page.mockResolvedValueOnce(null);
    await expect(proposeSectionCopy(scope, payload)).rejects.toThrow();
    await expect(proposeSectionCopy(scope, { ...payload, revision: 4 })).rejects.toThrow();
    await expect(
      proposeSectionCopy(scope, { ...payload, selected: { id: section.id, title: "New" } }),
    ).rejects.toThrow();
    await expect(proposeSectionCopy(scope, { ...payload, prompt: " " })).rejects.toThrow();
    expect(mocks.bill).not.toHaveBeenCalled();
    expect(mocks.allow).not.toHaveBeenCalled();
  });

  it("reserves before limiting and stops before generation on denial", async () => {
    mocks.bill.mockRejectedValueOnce(new Error("not entitled"));
    await expect(proposeSectionCopy(scope, payload)).rejects.toThrow("not entitled");
    expect(mocks.allow).not.toHaveBeenCalled();
    mocks.allow.mockResolvedValueOnce(false);
    await expect(proposeSectionCopy(scope, payload)).rejects.toThrow();
    expect(mocks.bill).toHaveBeenCalledTimes(2);
    expect(mocks.composition).not.toHaveBeenCalled();
  });

  it("rechecks the owning design before returning a generated suggestion", async () => {
    mocks.read.mockResolvedValueOnce(snapshot).mockResolvedValueOnce({ ...snapshot, revision: 4 });
    await expect(proposeSectionCopy(scope, payload)).rejects.toThrow();
    expect(mocks.composition).toHaveBeenCalledTimes(1);
  });
});
