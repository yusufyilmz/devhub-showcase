import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { JobInterviewPrep } from "../../socials/jobs/JobInterviewPrep";
import { CvJobReview } from "./CvJobReview";
import { CvSettingsEditor } from "./CvSettingsEditor";
import { CvVersionFields } from "./CvVersionFields";
import { CvVersionsEditor } from "./CvVersionsEditor";

const layouts = [
  { id: "classic", name: "Classic" },
  { id: "compact", name: "Compact" },
];
const settings = {
  fontSize: 10,
  includeLanguages: true,
  includeProjects: true,
  pageSize: "A4",
  showEmail: true,
  showPhone: false,
} as const;
const fields = {
  items: [{ action: "Remove", key: "designer", label: "Designer", onExclude: fn() }],
  language: "en",
  layout: "classic",
  layouts,
  name: "Library roles",
  onLanguageChange: fn(),
  onLayoutChange: fn(),
  onMoveUp: fn(),
  onNameChange: fn(),
  onSummaryChange: fn(),
  onTitleChange: fn(),
  order: ["Experience", "Projects"],
  summary: "I design software for libraries.",
  title: "Product designer",
};
const versions = {
  busy: false,
  createDisabled: false,
  dirty: false,
  error: "",
  onCreate: fn(),
  onDuplicate: fn(),
  onRemove: fn(),
  onSave: fn(),
  onSelect: fn(),
  selected: "",
  sourceRevision: 4,
  variants: [{ id: "one", name: "Library roles" }],
};
const review = {
  disabled: false,
  job: "",
  onCreate: fn(),
  onJobChange: fn(),
  onReview: fn(),
  onSelect: fn(),
  selected: [],
};
const prep = { error: "", onGenerate: fn(), overLimit: false, pending: false };

const meta = {
  component: CvSettingsEditor,
  parameters: { layout: "padded" },
  title: "UI/Portfolio/CV",
} satisfies Meta<typeof CvSettingsEditor>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Settings",
          <CvSettingsEditor
            key="settings"
            layout="classic"
            layouts={layouts}
            onChange={fn()}
            onLayoutChange={fn()}
            settings={settings}
          />,
        ],
        ["Version fields", <CvVersionFields key="fields" {...fields} />],
        [
          "No version chosen",
          <CvVersionsEditor key="none" {...versions}>
            {null}
          </CvVersionsEditor>,
        ],
        [
          "Unsaved version",
          <CvVersionsEditor
            key="dirty"
            {...versions}
            dirty
            downloadHref="#cv"
            error="Saving failed."
            selected="one"
            variant={{ sourceRevision: 3 }}
          >
            <p>Draft fields</p>
          </CvVersionsEditor>,
        ],
        ["Job review empty", <CvJobReview key="empty" {...review} />],
        [
          "Job review matches",
          <CvJobReview
            key="matches"
            {...review}
            job="Library designer"
            review={[{ key: "designer", matched: ["library"], title: "Designer" }]}
          />,
        ],
        ["Interview prep", <JobInterviewPrep key="idle" {...prep} />],
        [
          "Interview prep ready",
          <JobInterviewPrep
            key="ready"
            {...prep}
            prep={{
              gaps: ["Budget ownership"],
              questions: ["How do you test with readers?"],
              summary: "Strong research background.",
            }}
          />,
        ],
      ]}
    />
  ),
};
