import type { Meta, StoryObj } from "@storybook/react-vite";

import { Paper } from "../../../layout/paper";
import { StoryGallery } from "../../../story-helpers/StoryGallery";
import { SectionContent } from "./SectionContent";

const meta = {
  args: {
    children: (
      <>
        <p className="m-0 text-base text-foreground">
          Fictional case studies in research, identity and publishing.
        </p>
        <Paper title="Research" titleLevel={3}>
          <p className="m-0 text-sm text-muted-foreground">
            Interviews and a short survey shaped the new onboarding.
          </p>
        </Paper>
      </>
    ),
  },
  component: SectionContent,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Section Content",
} satisfies Meta<typeof SectionContent>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const InContext: Story = {
  render: (args) => (
    <div className="mx-auto w-full max-w-3xl">
      <SectionContent {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, InContext }} wide />,
};
