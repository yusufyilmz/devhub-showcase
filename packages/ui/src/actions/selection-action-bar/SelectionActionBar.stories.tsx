import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Button } from "../button/Button";
import { SelectionActionBar } from "./SelectionActionBar";

const meta = {
  args: {
    action: <Button size="sm">Archive</Button>,
    detail: "Changes apply to every selected project.",
    title: "3 projects selected",
  },
  argTypes: { layout: { control: "select", options: ["inline", "stacked"] } },
  component: SelectionActionBar,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Actions/Selection Action Bar",
} satisfies Meta<typeof SelectionActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};

export const Stacked: Story = { args: { layout: "stacked" }, parameters: { layout: "centered" } };

export const AllVariants: Story = {
  render: (args) => (
    <VariantGallery
      variants={[
        ["Inline", <SelectionActionBar {...args} key="Inline" layout="inline" />],
        ["Stacked", <SelectionActionBar {...args} key="Stacked" layout="stacked" />],
        ["Title only", <SelectionActionBar icon={null} key="Title only" title={args.title} />],
      ]}
    />
  ),
};
