import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { Button } from "../button";
import { SelectionActionBar } from "./SelectionActionBar";

const onChangeTemplate = fn();

const meta = {
  args: {
    action: (
      <Button onClick={onChangeTemplate} size="sm" variant="ghost">
        Choose a different template
      </Button>
    ),
    detail: "2 pages · you can change everything later",
    title: "Olive & Ember selected",
  },
  component: SelectionActionBar,
  title: "UI Old/Actions/Selection Action Bar",
} satisfies Meta<typeof SelectionActionBar>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Inline: Story = {
  decorators: [
    (Story) => (
      <div className="w-full max-w-[860px]">
        <Story />
      </div>
    ),
  ],
};

export const Stacked: Story = {
  args: { layout: "stacked" },
  decorators: [
    (Story) => (
      <div className="w-full max-w-[343px]">
        <Story />
      </div>
    ),
  ],
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Choose a different template" })).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(onChangeTemplate).toHaveBeenCalled();
  },
};

export const WithoutAction: Story = {
  ...Stacked,
  args: { action: undefined, layout: "stacked" },
  play: undefined,
};
