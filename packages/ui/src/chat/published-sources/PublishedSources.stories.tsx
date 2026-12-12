import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { Button } from "../../actions/button";
import { PublishedSources } from "./PublishedSources";

const meta = {
  args: { label: "Published sources" },
  component: PublishedSources,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Published Sources",
} satisfies Meta<typeof PublishedSources>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  render: (args) => (
    <div className="w-[560px] max-w-full">
      <PublishedSources {...args}>
        <Button onClick={fn()} presentation="expressive" size="sm" variant="outline">
          Featured projects
        </Button>
        <Button onClick={fn()} presentation="expressive" size="sm" variant="outline">
          Experience
        </Button>
      </PublishedSources>
    </div>
  ),
};
