// @vitest-environment jsdom

import { useState } from "react";
import { renderToStaticMarkup } from "react-dom/server";

import { cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import type { ProfileActionResult, ProfileSaveInput } from "@internal/assistant/studio/ui";
import type { CvLibraryActions } from "@internal/pageforge/portfolio/cv-versions";
import type { SectionLibrary } from "@internal/pageforge/portfolio/host";
import {
  EducationEditor,
  SectionSettingsEditor,
} from "@internal/pageforge/portfolio/section-editors";
import { ConfiguredSection, RegisteredSections } from "@internal/pageforge/portfolio/ui";
import {
  getPortfolioSections,
  type PortfolioProfile,
  profile,
  profileSchema,
  selectPortfolioContent,
} from "@internal/types";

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

const sampleProject = profile.projects[0];
if (!sampleProject) throw new Error("Expected a sample project");

function DraftSettings({ draft }: { draft: PortfolioProfile }) {
  const [value, setValue] = useState(draft);
  return <SectionSettingsEditor initialSection="projects" onChange={setValue} profile={value} />;
}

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

describe("SectionSettings", () => {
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
  });
  it("previews the chosen layout with current draft content and excludes private projects", () => {
    const draft: PortfolioProfile = {
      ...profile,
      projects: [
        {
          ...sampleProject,
          id: "draft",
          name: "My draft project",
          public: true,
        },
        {
          ...sampleProject,
          id: "private",
          name: "My private project",
          public: false,
        },
      ],
    };
    render(<DraftSettings draft={draft} />);
    const preview = screen.getByRole("region", {
      name: "Projects live preview",
    });
    expect(within(preview).getByText("My draft project")).toBeTruthy();
    expect(within(preview).queryByText("My private project")).toBeNull();
    fireEvent.click(screen.getByRole("button", { name: "Tabs" }));
    expect(within(preview).getByRole("tab", { name: "My draft project" })).toBeTruthy();
    fireEvent.click(screen.getByLabelText("Show section"));
    expect(within(preview).getByText("Section hidden.")).toBeTruthy();
  });

  it("arranges items and lets users exclude and restore items inside the preview", () => {
    render(
      <DraftSettings
        draft={{
          ...profile,
          projects: [{ ...sampleProject, id: "draft", name: "Project A", public: true }],
        }}
      />,
    );
    const preview = within(screen.getByRole("region", { name: "Projects live preview" }));
    fireEvent.click(screen.getByRole("button", { name: "Gallery" }));
    fireEvent.click(screen.getByRole("button", { name: "Column" }));
    expect(
      preview.getByText("Project A").closest("[data-direction]")?.getAttribute("data-direction"),
    ).toBe("column");
    fireEvent.click(preview.getByRole("checkbox", { name: "Include Project A" }));
    expect(preview.getByText("No items to preview.")).toBeTruthy();
    fireEvent.click(preview.getByRole("checkbox", { name: "Include Project A" }));
    expect(preview.queryByText("No items to preview.")).toBeNull();
  });

  it("updates the live preview as project fields change and shows an empty state", () => {
    const onChange = vi.fn();
    const draft = { ...profile, projects: [] };
    const { rerender } = render(
      <SectionSettingsEditor initialSection="projects" onChange={onChange} profile={draft} />,
    );
    const preview = within(screen.getByRole("region", { name: "Projects live preview" }));
    expect(preview.getByText("No items to preview.")).toBeTruthy();
    rerender(
      <SectionSettingsEditor
        initialSection="projects"
        onChange={onChange}
        profile={{
          ...draft,
          projects: [{ ...sampleProject, name: "Newly entered project", public: true }],
        }}
      />,
    );
    expect(preview.getByText("Newly entered project")).toBeTruthy();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("shows Education examples for empty fields only in the editor", () => {
    const draft = { ...profile, education: [] };
    const onChange = vi.fn();
    const { rerender } = render(
      <SectionSettingsEditor initialSection="education" onChange={onChange} profile={draft} />,
    );
    const preview = within(screen.getByRole("region", { name: "Education live preview" }));
    expect(preview.getByText(/Example University/)).toBeTruthy();
    expect(preview.queryByRole("checkbox")).toBeNull();

    const entry = {
      degree: "M.Sc.",
      end: "2022-06-01",
      field: "",
      id: "draft",
      institution: "",
      start: "2020-08-01",
      url: "https://",
    };
    const partial = { ...draft, education: [entry] };
    rerender(
      <>
        <EducationEditor onChange={onChange} profile={partial} />
        <SectionSettingsEditor initialSection="education" onChange={onChange} profile={partial} />
      </>,
    );
    expect(screen.getByPlaceholderText("Example University")).toHaveProperty("value", "");
    expect(screen.getByPlaceholderText("https://example.edu")).toHaveProperty("value", "");
    const partialPreview = within(screen.getByRole("region", { name: "Education live preview" }));
    expect(partialPreview.getByRole("heading", { name: "M.Sc. · Computer Science" })).toBeTruthy();
    const section = getPortfolioSections(partial).find(({ kind }) => kind === "education");
    if (!section) throw new Error("Expected an Education section");
    const publicMarkup = renderToStaticMarkup(
      <ConfiguredSection profile={partial} section={section} />,
    );
    expect(publicMarkup).not.toContain("Computer Science");
    expect(publicMarkup).not.toContain("Example University");
    expect(onChange).not.toHaveBeenCalled();
  });

  it("opens on the editor section and switches the preview without changing form data", () => {
    const onChange = vi.fn();
    render(
      <SectionSettingsEditor initialSection="projects" onChange={onChange} profile={profile} />,
    );
    const picker = within(screen.getByRole("group", { name: "Preview sections" }));
    expect(picker.getByRole("button", { name: "Projects", pressed: true })).toBeTruthy();
    fireEvent.click(picker.getByRole("button", { name: "Education" }));
    expect(screen.getByRole("region", { name: "Education live preview" })).toBeTruthy();
    expect(screen.queryByRole("region", { name: "Projects live preview" })).toBeNull();
    expect(onChange).not.toHaveBeenCalled();
  });

  it("starts expanded and lets the user collapse and reopen the panel", () => {
    render(<DraftSettings draft={profile} />);
    const summary = screen.getByText("Section visibility and layout");
    const panel = summary.closest("details");
    expect(panel?.open).toBe(true);
    fireEvent.click(summary);
    expect(panel?.open).toBe(false);
    fireEvent.click(summary);
    expect(panel?.open).toBe(true);
  });
  it("round trips compatible settings and rejects cross section renderers, duplicates and executable settings", () => {
    const sectionSettings = {
      projects: {
        direction: "column",
        itemIds: [],
        renderer: "project-gallery",
        visible: false,
      },
    };
    expect(
      profileSchema.parse(JSON.parse(JSON.stringify({ ...profile, sectionSettings })))
        .sectionSettings,
    ).toEqual(sectionSettings);
    for (const invalid of [
      { about: { renderer: "project-carousel" } },
      { projects: { itemIds: ["same", "same"] } },
      { projects: { direction: "diagonal" } },
      { projects: { html: "<script/>" } },
      { custom: { visible: true } },
    ])
      expect(profileSchema.safeParse({ ...profile, sectionSettings: invalid }).success).toBe(false);
  });
  it("selects content by stable IDs, never reveals private projects and leaves the original document intact", () => {
    const source: PortfolioProfile = {
      ...profile,
      projects: [
        {
          ...sampleProject,
          id: "private",
          name: "Private secret",
          public: false,
        },
        {
          ...sampleProject,
          id: "chosen",
          name: "Chosen work",
          public: true,
        },
        { ...sampleProject, id: "other", name: "Other work", public: true },
      ],
      sectionSettings: {
        experience: { itemIds: [] },
        projects: { itemIds: ["private", "chosen"] },
      },
    };
    const before = JSON.stringify(source);
    const selected = selectPortfolioContent(source);
    expect(selected.projects.map(({ id }) => id)).toEqual(["chosen"]);
    expect(selected.experiences).toEqual([]);
    expect(JSON.stringify(source)).toBe(before);
    const configured = {
      ...source,
      sectionSettings: {
        ...source.sectionSettings,
        projects: {
          ...source.sectionSettings?.projects,
          renderer: "project-tabs" as const,
        },
      },
    };
    const markup = renderToStaticMarkup(
      <RegisteredSections
        profile={configured}
        renderers={Object.fromEntries(
          getPortfolioSections(configured).map(({ renderer }) => [renderer, null]),
        )}
      />,
    );
    expect(markup).toContain("Chosen work");
    expect(markup).not.toContain("Private secret");
    expect(markup).not.toContain("Other work");
  });
  it("saves editor choices, visibility and item selection and restores them after reloading", async () => {
    const initial = {
      profile: profileSchema.parse(profile),
      revision: 1,
      updatedAt: "2026-10-30",
      username: "example-person",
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
    fireEvent.click(screen.getByRole("button", { name: "Section display" }));
    const picker = within(await screen.findByRole("group", { name: "Preview sections" }));
    fireEvent.click(picker.getByRole("button", { name: "Projects" }));
    const projects = screen.getByRole("group", { name: "Projects" });
    fireEvent.click(within(projects).getByRole("button", { name: "Cards" }));
    fireEvent.click(within(projects).getByRole("button", { name: "Column" }));
    fireEvent.click(within(projects).getByLabelText("Auto-include all items"));
    const first = sampleProject;
    fireEvent.click(within(projects).getByLabelText(`Include ${first.name}`));
    fireEvent.click(picker.getByRole("button", { name: "About" }));
    const about = screen.getByRole("group", { name: "About" });
    fireEvent.click(within(about).getByLabelText("Show section"));
    fireEvent.click(screen.getByRole("button", { name: "Save changes" }));
    await waitFor(() => expect(screen.getByRole("status").textContent).toContain("Saved"));
    expect(saved.profile.sectionSettings?.projects).toEqual({
      direction: "column",
      itemIds: [first.id],
      renderer: "project-cards",
    });
    expect(saved.profile.sectionSettings?.about?.visible).toBe(false);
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
    fireEvent.click(screen.getByRole("button", { name: "Section display" }));
    fireEvent.click(
      within(await screen.findByRole("group", { name: "Preview sections" })).getByRole("button", {
        name: "Projects",
      }),
    );
    const reloadedProjects = within(screen.getByRole("group", { name: "Projects" }));
    expect(reloadedProjects.getByRole("button", { name: "Cards", pressed: true })).toBeTruthy();
    fireEvent.click(screen.getByRole("button", { name: "Reset Projects to default" }));
    expect(
      reloadedProjects.getByRole("button", {
        name: "Layout default",
        pressed: true,
      }),
    ).toBeTruthy();
  });
});
