import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import {
  EducationFields,
  ExperienceFields,
  ProjectFields,
} from "../../portfolio/cv/fields/CareerFields";
import { ProfileFields } from "../../portfolio/cv/fields/ProfileFields";
import { SkillsFields } from "../../portfolio/cv/fields/SkillsFields";
import { AssistantTools } from "./AssistantTools";
import { CollectionEditor } from "./CollectionEditor";
import { CreatePortfolioForm } from "./CreatePortfolioForm";
import { EditorGuidance } from "./EditorGuidance";
import { FieldVisibilityEditor } from "./FieldVisibilityEditor";
import { GuidedOnboarding, SetupNavigation } from "./GuidedOnboarding";
import { LanguageSettingsEditor } from "./LanguageSettingsEditor";
import { LayoutEditor } from "./LayoutEditor";
import { PortfolioFooterEditor } from "./PortfolioFooterEditor";
import { PortfolioTypePicker } from "./PortfolioTypePicker";
import { SectionFields } from "./SectionFields";
import { TemplatePicker } from "./TemplatePicker";

const options = [
  { audience: "Designers", description: "Lead with your work.", id: "designer", name: "Designer" },
  { audience: "Engineers", description: "Lead with projects.", id: "engineer", name: "Engineer" },
] as const;
const languages = [
  { id: "en", name: "English" },
  { id: "tr", name: "Türkçe" },
] as const;
const profile = {
  about: ["I design software for libraries."],
  email: "alex@example.com",
  github: "",
  linkedin: "",
  location: "Barcelona",
  name: "Alex Morgan",
  phone: "",
  summary: "Product designer",
  title: "Designer",
  website: "",
};
const writing = { field: "summary", length: "standard", tone: "friendly" } as const;
const assistant = {
  items: [{ id: "one", title: "Event Directory" }],
  onFieldChange: fn(),
  onItemChange: fn(),
  onKindChange: fn(),
  onLengthChange: fn(),
  onToneChange: fn(),
  writing,
};
const caption = { onChange: fn(), value: "A lending tool" };

const meta = {
  component: ProfileFields,
  parameters: { layout: "padded" },
  title: "UI/Editors/Portfolio Controls",
} satisfies Meta<typeof ProfileFields>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Profile",
          <ProfileFields key="profile" onChange={fn()} onImprove={fn()} value={profile} />,
        ],
        [
          "Experience",
          <ExperienceFields
            create={() => ({
              achievements: [],
              company: "",
              companyUrl: "",
              end: null,
              id: "new",
              position: "",
              start: "",
            })}
            items={[
              {
                achievements: ["Built a lending tool."],
                company: "Fieldwork Studio",
                companyUrl: "",
                end: null,
                id: "designer",
                position: "Designer",
                start: "2021-01-01",
              },
            ]}
            key="experience"
            onChange={fn()}
          />,
        ],
        [
          "Education",
          <EducationFields
            create={() => ({
              degree: "",
              end: "",
              field: "",
              id: "new",
              institution: "",
              start: "",
              url: "",
            })}
            items={[
              {
                degree: "BA",
                end: "2019-06-01",
                field: "Design",
                id: "school",
                institution: "Northline College",
                start: "2015-09-01",
                url: "",
              },
            ]}
            key="education"
            onChange={fn()}
          />,
        ],
        [
          "Projects",
          <ProjectFields
            create={() => ({
              company: "",
              coverImage: "",
              description: "",
              experienceId: null,
              id: "new",
              name: "",
              public: true,
              skills: [],
              sourceUrl: "",
              url: "",
            })}
            experiences={[{ company: "Fieldwork Studio", id: "designer" }]}
            items={[
              {
                company: "Fieldwork Studio",
                coverImage: "",
                description: "Events for libraries.",
                experienceId: null,
                id: "directory",
                name: "Event Directory",
                public: true,
                skills: ["Research"],
                sourceUrl: "",
                url: "",
              },
            ]}
            key="projects"
            onChange={fn()}
          />,
        ],
        [
          "Collection",
          <CollectionEditor
            create={() => ({ id: "new", name: "" })}
            getTitle={(item) => item.name}
            items={[{ id: "one", name: "Interviews" }]}
            key="collection"
            maxItems={3}
            onChange={fn()}
            render={(item) => <p>{item.name}</p>}
            title="Notes"
          />,
        ],
        [
          "Skills",
          <SkillsFields
            groups={{ Design: ["Research"] }}
            key="skills"
            onAdd={fn()}
            onChange={fn()}
            onRemove={fn()}
            onRename={fn()}
          />,
        ],
        [
          "Skills error",
          <SkillsFields
            error="Name each group once."
            groups={{}}
            key="error"
            onAdd={fn()}
            onChange={fn()}
            onRemove={fn()}
            onRename={fn()}
          />,
        ],
        ["Writing help", <AssistantTools key="writing" kind="writing" {...assistant} />],
        ["Editing help", <AssistantTools key="edit" kind="edit" {...assistant} />],
        [
          "Create portfolio",
          <CreatePortfolioForm
            busy={false}
            email="alex@example.com"
            key="create"
            layout="designer"
            name="Alex Morgan"
            onClearImport={fn()}
            onEmailChange={fn()}
            onImport={fn()}
            onLayoutChange={fn()}
            onNameChange={fn()}
            onSubmit={fn()}
            onUsernameChange={fn()}
            options={options}
            username="alex"
          />,
        ],
        [
          "Create failed",
          <CreatePortfolioForm
            busy
            email=""
            error="That username is taken."
            importedName="cv.json"
            key="failed"
            layout="engineer"
            name=""
            onClearImport={fn()}
            onEmailChange={fn()}
            onImport={fn()}
            onLayoutChange={fn()}
            onNameChange={fn()}
            onSubmit={fn()}
            onUsernameChange={fn()}
            options={options}
            username="alex"
          />,
        ],
        [
          "Guidance",
          <EditorGuidance
            canRedo={false}
            canUndo
            items={[
              {
                complete: true,
                essential: true,
                label: "Name",
                reason: "Shown first.",
                tab: "profile",
              },
              {
                complete: false,
                essential: false,
                label: "Projects",
                reason: "Show work.",
                tab: "projects",
              },
            ]}
            key="guidance"
            onNavigate={fn()}
            redo={fn()}
            undo={fn()}
          />,
        ],
        [
          "Field visibility",
          <FieldVisibilityEditor
            contactFields={["email", "phone"]}
            key="visibility"
            onFieldChange={fn()}
            onVisibilityChange={fn()}
            surfaces={["website", "cv"]}
            visibility="public"
            visible={(_, key) => key === "email"}
          />,
        ],
        [
          "Onboarding",
          <GuidedOnboarding
            key="onboarding"
            managed={false}
            onChange={fn()}
            onContinue={fn()}
            onGoogleImport={fn()}
            onImport={fn()}
            options={options}
            value="designer"
          />,
        ],
        [
          "Setup navigation",
          <SetupNavigation
            key="setup"
            onImport={fn()}
            onManual={fn()}
            onStep={fn()}
            step="details"
          />,
        ],
        [
          "Languages",
          <LanguageSettingsEditor
            cv="en"
            key="languages"
            languages={languages}
            onCvChange={fn()}
            onPortfolioChange={fn()}
            portfolio="tr"
          />,
        ],
        [
          "Layout",
          <LayoutEditor key="layout" onChange={fn()} options={options} value="designer" />,
        ],
        [
          "Type picker",
          <PortfolioTypePicker key="type" onChange={fn()} options={options} value="engineer" />,
        ],
        [
          "Footer",
          <PortfolioFooterEditor
            description=""
            key="footer"
            links={[{ href: "https://example.com", id: "one", label: "Blog" }]}
            maxLinks={3}
            onAddLink={fn()}
            onDescriptionChange={fn()}
            onLinksChange={fn()}
            placeholder="A closing line"
          />,
        ],
        [
          "Templates",
          <TemplatePicker
            key="templates"
            onSelect={fn()}
            templates={[
              { description: "Calm and simple.", href: "#studio", id: "studio", name: "Studio" },
            ]}
          />,
        ],
        ["Pull quote", <SectionFields key="quote" variant="pull-quote" />],
        ["Caption", <SectionFields caption={caption} key="caption" variant="caption" />],
        [
          "Certifications",
          <SectionFields
            entries={[{ id: "a11y", onChange: fn(), title: "Accessibility", value: "2027" }]}
            key="certifications"
            variant="certifications"
          />,
        ],
        [
          "Coordinates",
          <SectionFields
            key="coordinates"
            latitude={{ onChange: fn(), value: "41.38" }}
            longitude={{ onChange: fn(), value: "2.17" }}
            variant="coordinates"
          />,
        ],
      ]}
    />
  ),
};
