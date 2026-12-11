import type { Meta, StoryObj } from "@storybook/react-vite";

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
  title: "UI V2/Actions/Selection Action Bar",
} satisfies Meta<typeof SelectionActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};

export const Stacked: Story = { args: { layout: "stacked" }, parameters: { layout: "centered" } };
