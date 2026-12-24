import { readFileSync } from "node:fs";
import { renderToStaticMarkup } from "react-dom/server";

import { describe, expect, it } from "vitest";

import {
  applySectionTemplate,
  authorableSectionTypes,
  type CustomSection,
  createEmptyProfile,
  customSectionViews,
  getPortfolioSections,
  profileSchema,
  sectionRegistry,
  sectionTemplateFileSchema,
} from "@internal/types";

import { importPageForge, parseSectionFile } from "../../document/portfolio/import-sections";
import { getPortfolioResources } from "../../document/portfolio/resources";
import { ConfiguredSection } from "./ConfiguredSection";
import { EngineerPage } from "./EngineerPage";
import { PortfolioLayout } from "./PortfolioLayout";
import { portfolioRenderers } from "./portfolio-renderers";
import { RegisteredSections } from "./RegisteredSections";
import { createSectionExample } from "./section-catalog/section-example";

const profile = createEmptyProfile({ email: "studio@example.test" });
const legacyFile = readFileSync(
  new URL("../../__mocks__/pageforge-sections.json", import.meta.url),
  "utf8",
);
const sample: CustomSection = {
  id: "custom-aaaaaaaa-aaaa-4aaa-8aaa-aaaaaaaaaaaa",
  items: [
    { body: "My answer", id: "bbbbbbbb-bbbb-4bbb-8bbb-bbbbbbbbbbbb", title: "A question", url: "" },
  ],
  renderer: "accordion",
  sectionType: "faq",
  title: "Questions",
  visible: true,
};
function publish(customSections: CustomSection[]) {
  return renderToStaticMarkup(
    <RegisteredSections
      profile={{ ...profile, customSections }}
      renderers={Object.fromEntries(
        Object.values(sectionRegistry).flatMap(({ renderers }) =>
          renderers.map((kind) => [kind, null]),
        ),
      )}
    />,
  );
}
describe("Portfolio section rendering", () => {
  it("replays the original PageForge library through template import, persistence and public rendering", () => {
    const { document } = importPageForge(parseSectionFile(legacyFile), () => crypto.randomUUID());
    const template = sectionTemplateFileSchema.parse(parseSectionFile(JSON.stringify(document)));
    const copy = applySectionTemplate(profile, template, "replace", () => crypto.randomUUID());
    const sections = profileSchema.parse(JSON.parse(JSON.stringify(copy))).customSections ?? [];
    expect(sections).toHaveLength(42);
    expect(new Set(sections.map(({ sectionType }) => sectionType)).size).toBe(42);
    const html = publish(sections);
    let previous = -1;
    for (const [index, section] of sections.entries()) {
      expect(section.id).not.toBe(template.sections[index]?.id);
      const position = html.indexOf(`id="${section.id}"`);
      expect(position, section.sectionType).toBeGreaterThan(previous);
      expect(html).toContain(`data-section-type="${section.sectionType}"`);
      previous = position;
    }
    expect(html).toContain("With clear sections.");
    expect(html).toContain("Example Author");
    expect(html).not.toContain(template.sections[0]?.id);
  });

  it.each([
    ["experience", "work-experience"],
    ["experiences", "work-experience"],
    ["gallery", "gallery-grid"],
    ["skills", "technical-skills"],
    ["socials", "social-links"],
    ["statistics", "stats"],
  ])("imports the historical %s alias and dispatches its saved renderer", (alias, type) => {
    const fixture: { content: { main: { blocks: { type: string; content: unknown }[] }[] } } =
      JSON.parse(legacyFile);
    const block = fixture.content.main[0]?.blocks.find((entry) => entry.type === type);
    if (!block) throw new Error(`Missing historical block: ${type}`);
    const { document } = importPageForge([{ ...block, type: `${alias}_section` }], () =>
      crypto.randomUUID(),
    );
    expect(document.sections[0]?.sectionType).toBe(type);
    expect(publish(document.sections)).toContain(`data-section-type="${type}"`);
  });

  it.each(customSectionViews)(
    "keeps legacy %s content and anchors without sectionType",
    (renderer) => {
      const legacy = { ...sample, renderer, sectionType: undefined };
      const file = JSON.stringify({ ...profile, customSections: [legacy] });
      const saved = profileSchema.parse(JSON.parse(file));
      const html = publish(saved.customSections ?? []);
      expect(html).toContain(`aria-labelledby="${sample.id}-heading"`);
      expect(html).toContain(`id="${sample.id}-heading"`);
      expect(html).toContain("A question");
      expect(html).toContain("My answer");
    },
  );

  it("mounts the same saved sections and localized platform links in both layout adapters", () => {
    const saved = {
      ...profile,
      customSections: [sample],
      name: "Alex Morgan",
      portfolioLanguage: "tr" as const,
    };
    const designer = renderToStaticMarkup(
      <PortfolioLayout profile={{ ...saved, portfolioType: "designer" }} username="alex-morgan" />,
    );
    const engineer = renderToStaticMarkup(
      <EngineerPage
        profile={{ ...saved, portfolioType: "engineer" }}
        resources={getPortfolioResources(saved)}
      />,
    );
    for (const html of [designer, engineer]) {
      expect(html).toContain(`id="${sample.id}"`);
      expect(html).toContain('href="/login"');
      expect(html).toContain("Siteni oluştur");
      expect(html).toContain('aria-label="AM · Alex Morgan"');
    }
    expect(designer).toContain('href="/alex-morgan/cv.pdf"');
    expect(engineer).toContain('href="#summary"');
  });

  it("keeps private projects out of both default work layouts", () => {
    const views = portfolioRenderers({
      ...profile,
      projects: [true, false].map((visible) => ({
        company: "Studio",
        description: visible ? "Published work" : "Unpublished work",
        experienceId: null,
        id: visible ? "shared" : "draft",
        name: "Project",
        public: visible,
        skills: [],
        sourceUrl: null,
        url: null,
      })),
    });
    for (const view of [views["project-list"], views["project-gallery"]]) {
      const html = renderToStaticMarkup(view);
      expect(html).toContain("Published work");
      expect(html).not.toContain("Unpublished work");
    }
  });

  it("filters old project layouts before applying custom preview anchors", () => {
    const saved = profileSchema.parse({
      ...profile,
      portfolioType: "designer",
      projects: ["selected", "private", "unselected"].map((id) => ({
        company: "Studio",
        description: `Details for ${id}`,
        experienceId: null,
        id,
        name: id,
        public: id !== "private",
        skills: [],
        sourceUrl: null,
        url: null,
      })),
      sectionSettings: {
        projects: { direction: "row", itemIds: ["selected", "private"], renderer: "project-list" },
      },
    });
    const section = getPortfolioSections(saved).find((entry) => entry.kind === "projects");
    if (!section) throw new Error("Missing projects");
    for (const previewId of [undefined, "project-preview"]) {
      const html = renderToStaticMarkup(
        <ConfiguredSection previewId={previewId} profile={saved} section={section} />,
      );
      expect(html).toContain(`id="${previewId ?? "work"}"`);
      expect(html).toContain('data-direction="row"');
      expect(html).toContain("Details for selected");
      expect(html).not.toMatch(/Details for (private|unselected)/);
    }
    expect(saved.projects).toHaveLength(3);
  });

  it.each(authorableSectionTypes)("renders the %s example with its saved ID", (type) => {
    const { section } = createSectionExample(type);
    const html = publish([section]);
    expect(html).toContain(`data-section-type="${type}"`);
    expect(html).toContain(`id="${section.id}"`);
  });
  it("builds a contents list from visible section anchors", () => {
    const { section } = createSectionExample("table-of-contents");
    const result = publish([section, sample]);
    expect(result).toContain(`href="#${sample.id}"`);
  });
  it("renders a saved typed section without an app renderer and hides unpublished content", () => {
    const result = publish([
      sample,
      {
        ...sample,
        id: "custom-cccccccc-cccc-4ccc-8ccc-cccccccccccc",
        title: "Hidden",
        visible: false,
      },
    ]);
    expect(result).toContain("Questions");
    expect(result).toContain("A question");
    expect(result).not.toContain("Hidden");
  });
});
