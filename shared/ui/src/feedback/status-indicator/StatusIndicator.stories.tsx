import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { StatusIndicator } from "./StatusIndicator";

const meta = {
  args: { color: "green", label: "Online", mode: "decorative" },
  argTypes: {
    color: { control: "select", options: ["green", "gray", "red", "blue"] },
    mode: { control: "select", options: ["decorative", "semantic"] },
  },
  component: StatusIndicator,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Feedback/Status Indicator",
} satisfies Meta<typeof StatusIndicator>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Colours: Story = {
  render: () => (
    <div className="flex flex-col gap-s">
      <StatusIndicator color="green" label="Published" />
      <StatusIndicator color="gray" label="Draft" />
      <StatusIndicator color="red" label="Failed" />
      <StatusIndicator color="blue" label="Scheduled" />
    </div>
  ),
};

export const Semantic: Story = { args: { label: "Published", mode: "semantic" } };
export const Pulse: Story = { args: { label: "Syncing", pulse: true } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[
        ["Green", <StatusIndicator color="green" key="Green" label="Published" />],
        ["Gray", <StatusIndicator color="gray" key="Gray" label="Draft" />],
        ["Red", <StatusIndicator color="red" key="Red" label="Failed" />],
        ["Blue", <StatusIndicator color="blue" key="Blue" label="Scheduled" />],
        ["Semantic", <StatusIndicator key="Semantic" label="Connected" mode="semantic" />],
        [
          "Pulsing",
          <StatusIndicator color="blue" key="Pulsing" label="Syncing" mode="semantic" pulse />,
        ],
      ]}
    />
  ),
};
