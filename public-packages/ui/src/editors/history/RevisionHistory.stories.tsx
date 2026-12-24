import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { VariantGallery } from "../../__mocks__/VariantGallery";
import { RevisionHistory } from "./RevisionHistory";

const base = {
  busy: false,
  error: "",
  list: {
    currentRevision: 4,
    retention: { count: 20, days: 30 },
    revisions: [{ created_at: "2026-01-02 10:00", revision: 3 }],
  },
  notice: "",
  onCancel: fn(),
  onInspect: fn(),
  onRestore: fn(),
  onSelect: fn(),
  review: null,
  selected: "",
  stale: false,
};

const meta = {
  component: RevisionHistory,
  parameters: { layout: "padded" },
  title: "UI/Editors/History/Revision History",
} satisfies Meta<typeof RevisionHistory>;

export default meta;

export const AllVariants: StoryObj = {
  render: () => (
    <VariantGallery
      variants={[
        ["Ready", <RevisionHistory key="ready" {...base} />],
        ["Loading", <RevisionHistory key="loading" {...base} busy list={null} />],
        ["Error", <RevisionHistory key="error" {...base} error="Could not load revisions." />],
        [
          "Reviewing",
          <RevisionHistory
            key="review"
            {...base}
            review={{ after: { name: "Alex Morgan" }, before: { name: "Alex" }, revision: 3 }}
            selected="3"
            stale
          />,
        ],
      ]}
      wide
    />
  ),
};
