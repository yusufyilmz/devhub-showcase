import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { CvContentPreview } from "../../portfolio/cv/CvContentPreview";
import { DraftPreviewPane } from "./DraftPreviewPane";
import { EditorSidebar, MobileEditorSidebar } from "./EditorSidebar";
import { EditorWorkspace } from "./EditorWorkspace";

const cv = {
  contact: "alex@example.com",
  education: [
    { degree: "BA", field: "Design", id: "school", institution: "Northline", period: "2015–2019" },
  ],
  experienceLabel: "Experience",
  experiences: [
    {
      achievements: ["Built a lending tool."],
      company: "Fieldwork Studio",
      id: "designer",
      period: "2021–now",
      position: "Designer",
    },
  ],
  languages: [{ id: "en", language: "English", proficiency: "Fluent" }],
  name: "Alex Morgan",
  projects: [
    { description: "Events for libraries.", id: "dir", name: "Directory", skills: ["Research"] },
  ],
  skills: { Design: ["Research", "Prototyping"] },
  summary: "I design software for libraries.",
  title: "Product designer",
};
const groups = [{ items: ["Profile", "Experience"], label: "Content" }];
const sidebar = {
  active: "Profile",
  groups,
  onNavigate: fn(),
  onOpenChange: fn(),
  sectionListId: "story-sections",
  username: "alex",
};

const meta = {
  component: EditorWorkspace,
  parameters: { layout: "padded" },
  title: "UI/Editors/Workspace",
} satisfies Meta<typeof EditorWorkspace>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        ["CV content", <CvContentPreview key="cv" {...cv} />],
        [
          "Draft preview",
          <DraftPreviewPane cv={<p>CV preview</p>} downloadHref="#cv" key="draft">
            <p>Website preview</p>
          </DraftPreviewPane>,
        ],
        [
          "Sidebar open",
          <div className="flex h-80 transform-gpu overflow-hidden" key="open">
            <EditorSidebar key="open" {...sidebar} open />
          </div>,
        ],
        [
          "Sidebar closed",
          <div className="flex h-80 transform-gpu overflow-hidden" key="closed">
            <EditorSidebar key="closed" {...sidebar} open={false} />
          </div>,
        ],
        [
          "Mobile sidebar",
          <MobileEditorSidebar
            key="mobile"
            {...sidebar}
            open={false}
            sectionListId="story-mobile"
          />,
        ],
        [
          "Workspace",
          <div className="h-96 transform-gpu overflow-hidden" key="workspace">
            <EditorWorkspace
              active="Profile"
              groups={groups}
              key="workspace"
              onNavigate={fn()}
              preview={<p>Preview</p>}
              username="alex"
            >
              <p>Editor fields</p>
            </EditorWorkspace>
          </div>,
        ],
      ]}
      wide
    />
  ),
};
