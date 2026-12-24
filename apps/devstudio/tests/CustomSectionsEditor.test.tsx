// @vitest-environment jsdom

import { renderToStaticMarkup } from "react-dom/server";

import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ProfileActionResult, ProfileSaveInput } from "@internal/assistant/studio/ui";
import type { CvLibraryActions } from "@internal/pageforge/portfolio/cv-versions";
import type { SectionLibrary } from "@internal/pageforge/portfolio/host";
import {
  CustomSectionsEditor,
  SectionSettingsEditor,
} from "@internal/pageforge/portfolio/section-editors";
import { RegisteredSections } from "@internal/pageforge/portfolio/ui";
import {
  type CustomSection,
  customSectionViews,
  getPortfolioEntries,
  getPortfolioSections,
  type PortfolioProfile,
  profile,
  profileSchema,
} from "@internal/types";
import { CustomPortfolioSection } from "@mystudio/ui/sections";

import { StudioProfileEditor as ProfileEditor } from "@/features/pageforge/portfolios/editor/StudioProfileEditor";

import type { PortfolioActions } from "../src/features/pageforge/portfolios/portfolio-actions-context";

type SavedSnapshot = Extract<ProfileActionResult, { ok: true }>["snapshot"];

/** Replaces only the profile save action so the editor's real save path records each draft. */
function withProfileSave(
  base: PortfolioActions,
  save: (input: ProfileSaveInput) => SavedSnapshot,
): PortfolioActions {
  return {
    ...base,
    profile: {
      ...base.profile,
      save: async (_managedId, input) => ({ ok: true, snapshot: save(input) }),
    },
  };
}

const section: CustomSection = {
  id: "custom-aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  items: [
    {
      body: "A plain text story.\n\n<script>alert(1)</script>",
      id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb",
      title: "Community award",
      url: "https://example.com/award",
    },
  ],
  renderer: "list",
  title: "Awards",
  visible: true,
};

const sectionLibrary: SectionLibrary = {
  load: async () => ({ ok: true, revision: 0, templates: [] }),
  save: async ({ revision, templates }) => ({ ok: true, revision: revision + 1, templates }),
};

const cvLibrary: CvLibraryActions = {
  load: async () => ({ ok: true, revision: 0, variants: [] }),
  save: async ({ revision, variants }) => ({ ok: true, revision: revision + 1, variants }),
};

const portfolioActions: PortfolioActions = {
  cvImport: {
    extract: async () => ({ error: "Not used in this test.", ok: false, status: 503 }),
    status: async () => ({ error: "Not used in this test.", ok: false, status: 503 }),
  },
  google: {
    importProfile: async () => ({ error: "Not used in this test.", ok: false, status: 503 }),
    setup: async () => ({ error: "Not used in this test.", ok: false, status: 503 }),
  },
  history: {
    list: async () => ({
      currentRevision: 0,
      ok: true,
      retention: { count: 20, days: 90 },
      revisions: [],
    }),
    read: async () => ({ error: "Revision missing or expired.", ok: false }),
  },
  profile: {
    knowledge: async () => ({ error: "Not used in this test.", ok: false, status: 404 }),
    save: async () => ({ error: "Not used in this test.", ok: false, status: 409 }),
  },
  publication: {
    change: async () => ({ isPublic: false, ok: true, revision: 1 }),
    load: async () => ({ currentRevision: 0, ok: true, published: null, publishedCv: null }),
  },
  schedule: {
    change: async () => ({ error: "Not used in this test.", ok: false, status: 503 }),
    load: async () => ({ error: "Not used in this test.", ok: false, status: 503 }),
  },
};

function chooseOption(label: string, option: string) {
  Element.prototype.scrollIntoView ??= vi.fn();
  fireEvent.keyDown(screen.getByRole("combobox", { name: label }), { key: "ArrowDown" });
  fireEvent.keyDown(screen.getByRole("option", { name: option }), { key: "Enter" });
}

describe("CustomSections", () => {
  beforeEach(() => {
    vi.stubGlobal("matchMedia", () => ({
      addEventListener: vi.fn(),
      matches: false,
      removeEventListener: vi.fn(),
    }));
  });
  afterEach(() => {
    cleanup();
    vi.unstubAllGlobals();
    vi.restoreAllMocks();
  });
  it("previews a starter and edits the draft preview without changing the saved sequence", async () => {
    const draft = { ...profile, customSections: [section], sectionSequence: [section.id] };
    const onChange = vi.fn();
    const { rerender } = render(
      <CustomSectionsEditor focused onChange={onChange} profile={draft} />,
    );
    chooseOption("Section starter", "Pricing");
    fireEvent.click(screen.getByText("Preview section starter"));
    expect(await screen.findByRole("region", { name: "Pricing section example" })).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByText("Preview section starter"));
    fireEvent.click(screen.getByText("Preview Awards"));
    expect(
      within(screen.getByRole("region", { name: "Awards section preview" })).getByText(
        "Community award",
      ),
    ).toBeTruthy();
    fireEvent.change(screen.getByRole("textbox", { name: "Section name" }), {
      target: { value: "New awards" },
    });
    const updated = onChange.mock.lastCall?.[0] as PortfolioProfile;
    expect(updated.sectionSequence).toEqual([section.id]);
    rerender(<CustomSectionsEditor focused onChange={onChange} profile={updated} />);
    expect(screen.getByRole("region", { name: "New awards section preview" })).toBeTruthy();

    fireEvent.click(screen.getByRole("button", { name: "Add custom section" }));
    const added = onChange.mock.lastCall?.[0] as PortfolioProfile;
    expect(added.customSections?.at(-1)?.sectionType).toBe("pricing");
    expect(added.sectionSequence).toEqual([section.id, added.customSections?.at(-1)?.id]);
  });

  it("adds the selected layout from the live library without copying example content", () => {
    const onChange = vi.fn();
    render(
      <CustomSectionsEditor onChange={onChange} profile={{ ...profile, customSections: [] }} />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Browse section previews" }));
    fireEvent.change(screen.getByRole("searchbox", { name: "Find a section" }), {
      target: { value: "FAQ" },
    });
    fireEvent.click(screen.getByRole("button", { name: /^FAQ$/ }));
    fireEvent.click(screen.getByRole("button", { name: "Questions on the left" }));
    expect(onChange).not.toHaveBeenCalled();

    fireEvent.click(screen.getByRole("button", { name: "Add to portfolio" }));
    expect(onChange).toHaveBeenCalledTimes(1);
    expect(onChange.mock.lastCall?.[0].customSections).toEqual([
      expect.objectContaining({
        items: [],
        options: { layout: "faq-reversed" },
        sectionType: "faq",
      }),
    ]);
  });

  it.each([true, false])("adds a starter with its chosen layout (focused: %s)", (focused) => {
    const onChange = vi.fn();
    render(<CustomSectionsEditor focused={focused} onChange={onChange} profile={profile} />);
    chooseOption("Section starter", "FAQ");
    chooseOption("Section layout", "Questions on the left");
    fireEvent.click(screen.getByRole("button", { name: "Add custom section" }));
    expect(onChange.mock.lastCall?.[0].customSections.at(-1)).toMatchObject({
      items: [],
      options: { layout: "faq-reversed" },
      sectionType: "faq",
    });
    const saved = profileSchema.parse(JSON.parse(JSON.stringify(onChange.mock.lastCall?.[0])));
    expect(saved.customSections?.at(-1)).toMatchObject({
      options: { layout: "faq-reversed" },
      sectionType: "faq",
    });
  });

  it("updates only the selected built-in section layout", () => {
    const draft = { ...profile, sectionSettings: { education: { visible: false } } };
    const onChange = vi.fn();
    render(<SectionSettingsEditor initialSection="skills" onChange={onChange} profile={draft} />);
    fireEvent.click(screen.getByRole("button", { name: "List" }));
    expect(onChange.mock.lastCall?.[0].sectionSettings).toEqual({
      education: { visible: false },
      skills: { renderer: "skill-list" },
    });
  });

  it("round trips custom sections and mixed ordering while preserving existing sectionOrder", () => {
    const original = { ...profile, customSections: [section] };
    const defaultSections = getPortfolioSections(profile).map(({ id }) => id);
    const source: PortfolioProfile = {
      ...original,
      sectionSequence: [section.id, ...defaultSections],
    };
    const saved = profileSchema.parse(JSON.parse(JSON.stringify(source)));
    expect(saved.customSections).toEqual([section]);
    expect(getPortfolioEntries(saved).map(({ id }) => id)).toEqual([
      section.id,
      ...defaultSections,
    ]);
    expect(getPortfolioEntries(profile).map(({ id }) => id)).toEqual(defaultSections);
    expect(getPortfolioEntries(original).at(-1)?.id).toBe(section.id);
    for (const invalid of [
      { ...original, customSections: [section, section] },
      { ...original, sectionSequence: defaultSections },
      {
        ...original,
        sectionSequence: [...defaultSections, "custom-cccccccc-cccc-4ccc-8ccc-cccccccccccc"],
      },
      { ...original, customSections: [{ ...section, id: "projects" }] },
      { ...original, customSections: [{ ...section, html: "<script/>" }] },
      {
        ...original,
        customSections: [{ ...section, items: [section.items[0], section.items[0]] }],
      },
      {
        ...original,
        customSections: [
          {
            ...section,
            items: [{ ...section.items[0], url: "javascript:alert(1)" }],
          },
        ],
      },
    ])
      expect(profileSchema.safeParse(invalid).success).toBe(false);
  });
  it("renders every view as escaped content, skips hidden and empty sections and interleaves with built in sections", () => {
    for (const renderer of customSectionViews) {
      const markup = renderToStaticMarkup(
        <CustomPortfolioSection section={{ ...section, renderer }} />,
      );
      expect(markup).toContain("Community award");
      expect(markup).toContain("&lt;script&gt;");
      expect(markup).not.toContain("<script>");
    }
    const unsafe = {
      ...section,
      items: section.items.map((item) => ({
        ...item,
        url: "javascript:alert(1)",
      })),
    };
    expect(renderToStaticMarkup(<CustomPortfolioSection section={unsafe} />)).not.toContain(
      "href=",
    );
    expect(
      renderToStaticMarkup(<CustomPortfolioSection section={{ ...section, visible: false }} />),
    ).toBe("");
    expect(
      renderToStaticMarkup(<CustomPortfolioSection section={{ ...section, items: [] }} />),
    ).toBe("");
    const saved = {
      ...profile,
      customSections: [section],
      sectionSequence: [section.id, ...getPortfolioSections(profile).map(({ id }) => id)],
    };
    const markup = renderToStaticMarkup(
      <RegisteredSections
        profile={saved}
        renderers={Object.fromEntries(
          getPortfolioSections(saved).map(({ renderer }) => [
            renderer,
            <section key={renderer}>Existing content</section>,
          ]),
        )}
      />,
    );
    expect(markup.indexOf("Awards")).toBeLessThan(markup.indexOf("Existing content"));
  });
  it("creates, duplicates, reorders, removes and saves sections with independent IDs and reloads the saved draft", async () => {
    vi.spyOn(window, "confirm").mockReturnValue(true);
    const initial = {
      profile: profileSchema.parse(profile),
      revision: 1,
      updatedAt: "2026-10-30",
      username: "example-owner",
    };
    let saved = initial;
    const actions = withProfileSave(portfolioActions, (input) => {
      saved = { ...initial, profile: profileSchema.parse(input.profile), revision: 2 };
      return saved;
    });
    const editor = render(
      <ProfileEditor
        assistantActions={{
          interviewPrep: vi.fn(),
          propose: vi.fn(),
          status: vi.fn(),
        }}
        cvLibrary={cvLibrary}
        initial={initial}
        portfolioActions={actions}
        sectionLibrary={sectionLibrary}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Custom sections" }));
    fireEvent.click(await screen.findByRole("button", { name: "Add custom section" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Section name" }), {
      target: { value: "Awards" },
    });
    fireEvent.click(screen.getByRole("button", { name: "+ Add section items" }));
    fireEvent.change(screen.getByRole("textbox", { name: "Item title" }), {
      target: { value: "Community award" },
    });
    fireEvent.change(screen.getByLabelText(/^Item details/), {
      target: { value: "My story" },
    });
    fireEvent.click(screen.getByRole("button", { name: "Duplicate section" }));
    chooseOption("Editor section", "Section order");
    fireEvent.keyDown(await screen.findByRole("button", { name: "Reorder Awards copy" }), {
      key: "Home",
    });
    chooseOption("Editor section", "Custom sections");
    fireEvent.click(
      within(await screen.findByRole("group", { name: "Awards" })).getByRole("button", {
        name: "Remove section",
      }),
    );
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(saved.revision).toBe(2));
    expect(saved.profile.customSections).toHaveLength(1);
    expect(saved.profile.customSections?.[0]?.title).toBe("Awards copy");
    expect(saved.profile.sectionSequence?.[0]).toBe(saved.profile.customSections?.[0]?.id);
    expect(saved.profile.customSections?.[0]?.items[0]?.body).toBe("My story");
    editor.unmount();
    render(
      <ProfileEditor
        assistantActions={{
          interviewPrep: vi.fn(),
          propose: vi.fn(),
          status: vi.fn(),
        }}
        cvLibrary={cvLibrary}
        initial={saved}
        portfolioActions={portfolioActions}
        sectionLibrary={sectionLibrary}
      />,
    );
    fireEvent.click(screen.getByRole("button", { name: "Custom sections" }));
    expect(
      ((await screen.findByRole("textbox", { name: "Section name" })) as HTMLInputElement).value,
    ).toBe("Awards copy");
  });
});
