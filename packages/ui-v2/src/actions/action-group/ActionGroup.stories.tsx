import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../button/Button";
import { ActionGroup } from "./ActionGroup";

const meta = {
  args: {
    "aria-label": "Project actions",
    children: (
      <>
        <Button variant="outline">Edit</Button>
        <Button variant="secondary">Duplicate</Button>
        <Button variant="destructive">Delete</Button>
      </>
    ),
  },
  argTypes: { layout: { control: "select", options: ["inline", "stacked"] } },
  component: ActionGroup,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Actions/Action Group",
} satisfies Meta<typeof ActionGroup>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {};

export const Stacked: Story = { args: { layout: "stacked" } };
