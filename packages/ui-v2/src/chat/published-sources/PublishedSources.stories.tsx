import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { StudioButton } from "../../actions/studio-button";
import { PublishedSources } from "./PublishedSources";

const meta = {
  args: { label: "Published sources" },
  component: PublishedSources,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI V2/Chat/Published Sources",
} satisfies Meta<typeof PublishedSources>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[560px] max-w-full">
      <PublishedSources {...args}>
        <StudioButton onClick={fn()} size="sm" variant="outline">
          Featured projects
        </StudioButton>
        <StudioButton onClick={fn()} size="sm" variant="outline">
          Experience
        </StudioButton>
      </PublishedSources>
    </div>
  ),
};
