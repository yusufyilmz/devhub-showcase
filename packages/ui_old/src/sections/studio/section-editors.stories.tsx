import { type ComponentType, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import type { SectionLibrary } from "@shared/runtime/studio";
import { SectionLibraryProvider } from "@shared/runtime/studio";
import {
  type AuthorableSectionType,
  authorableSections,
  authorableSectionTypes,
  profile as exampleProfile,
  type PortfolioProfile,
} from "@shared/types";

import { EditSection } from "../../editors/editors";
import { SelectField } from "../../forms";
import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { sectionStory } from "../../storybook/section-story";
import { HeroSettingsEditor } from "../introduction-and-identity/hero/hero-section";
import {
  EducationEditor,
  ExperienceEditor,
  LanguagesEditor,
  ProjectsEditor,
} from "../jobs-and-career/job-listings/careers-section";
import { SkillsEditor } from "../portfolio-and-resume/skills-and-expertise/skills-section/skills-editor";
import { CustomSectionsEditor } from "./custom-sections-editor";
import { SectionOrderEditor } from "./section-order-editor";
import { SectionSettingsEditor } from "./section-settings-editor";
import { SectionTemplatesEditor } from "./section-templates-editor";
import type { CustomSectionsEditorOptions } from "./types";

function SectionEditorExample() {
  const [section, setSection] = useState(() => sectionStory("about").section);

  return (
    <div className="grid min-w-0 gap-md">
      <SelectField
        label="Section editor"
        onChange={(value) => setSection(sectionStory(value as AuthorableSectionType).section)}
        value={section.sectionType ?? "about"}
      >
        {authorableSectionTypes.map((type) => (
          <option key={type} value={type}>
            {authorableSections[type].name}
          </option>
        ))}
      </SelectField>
      <div className="min-w-0" data-section-editor={section.sectionType}>
        <EditSection key={section.sectionType} onChange={setSection} section={section} />
      </div>
    </div>
  );
}

const meta = {
  component: SectionEditorExample,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  title: "UI Old/Sections/Studio/Section Editors",
} satisfies Meta<typeof SectionEditorExample>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

function DraftEditor({ Editor }: { Editor: ComponentType<CustomSectionsEditorOptions> }) {
  const [profile, setProfile] = useState<PortfolioProfile>(() => ({
    ...exampleProfile,
    customSections: [sectionStory("services").section],
  }));
  return <Editor onChange={setProfile} profile={profile} />;
}

export const CustomSections: Story = {
  render: () => <DraftEditor Editor={CustomSectionsEditor} />,
};
export const SectionOrder: Story = { render: () => <DraftEditor Editor={SectionOrderEditor} /> };
export const SectionDisplay: Story = {
  render: () => <DraftEditor Editor={SectionSettingsEditor} />,
};
const emptyLibrary: SectionLibrary = {
  load: async () => ({ ok: true, revision: 0, templates: [] }),
  save: async ({ revision, templates }) => ({ ok: true, revision: revision + 1, templates }),
};

export const Templates: Story = {
  render: () => (
    <SectionLibraryProvider library={emptyLibrary}>
      <DraftEditor Editor={SectionTemplatesEditor} />
    </SectionLibraryProvider>
  ),
};
export const Skills: Story = { render: () => <DraftEditor Editor={SkillsEditor} /> };

export const CareerEducation: Story = { render: () => <DraftEditor Editor={EducationEditor} /> };
export const CareerExperience: Story = { render: () => <DraftEditor Editor={ExperienceEditor} /> };
export const CareerLanguages: Story = { render: () => <DraftEditor Editor={LanguagesEditor} /> };
export const CareerProjects: Story = { render: () => <DraftEditor Editor={ProjectsEditor} /> };
export const HeroSettings: Story = { render: () => <DraftEditor Editor={HeroSettingsEditor} /> };
