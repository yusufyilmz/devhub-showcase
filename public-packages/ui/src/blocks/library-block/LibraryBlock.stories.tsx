import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { LibraryBlock } from "./LibraryBlock";

const meta = {
  args: {
    accent: "already built.",
    children: <p className="mt-xl">Your library goes here.</p>,
    description: "Start from a section and make it yours.",
    eyebrow: "SECTION LIBRARY",
    headingId: "library-title",
    stat: { caption: "PICK · ARRANGE · PUBLISH", label: "types", note: "Mix them.", value: 24 },
    title: "Every section,",
    workflows: [
      {
        action: (
          <Button href="#cv" size="landing">
            Start a CV
          </Button>
        ),
        description: "Bring the CV you already have.",
        eyebrow: "IMPORT",
        id: "cv",
        note: "PDF only.",
        title: "Import your CV",
      },
      {
        action: (
          <Button href="#templates" variant="link">
            Explore
          </Button>
        ),
        description: "Pick a starting point.",
        eyebrow: "TEMPLATES",
        id: "templates",
        title: "Start from a template",
      },
    ],
  },
  component: LibraryBlock,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Blocks/Library Block",
} satisfies Meta<typeof LibraryBlock>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithoutWorkflows: Story = { args: { workflows: [] } };

export const Variants: Story = {
  render: (args) => (
    <div className="grid gap-xl">
      <LibraryBlock {...args} />
      <LibraryBlock {...args} headingId="without-workflows" workflows={[]} />
    </div>
  ),
};
