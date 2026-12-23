import type { Meta, StoryObj } from "@storybook/react-vite";
import { Bold, Italic, Underline } from "lucide-react";
import { expect, waitFor } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { ToggleGroup, ToggleGroupItem } from "./index";

const meta = {
  component: ToggleGroup,
  parameters: { layout: "centered" },
  title: "UI/Actions/Toggle Group",
} satisfies Meta<typeof ToggleGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Single: Story = {
  args: {
    "aria-label": "Alignment",
    children: [
      <ToggleGroupItem key="left" value="left">
        Left
      </ToggleGroupItem>,
      <ToggleGroupItem key="center" value="center">
        Center
      </ToggleGroupItem>,
      <ToggleGroupItem key="right" value="right">
        Right
      </ToggleGroupItem>,
    ],
    defaultValue: "center",
    type: "single",
  },
};

export const Multiple: Story = {
  args: {
    "aria-label": "Formatting",
    children: [
      <ToggleGroupItem aria-label="Bold" key="bold" value="bold">
        <Bold />
      </ToggleGroupItem>,
      <ToggleGroupItem aria-label="Italic" key="italic" value="italic">
        <Italic />
      </ToggleGroupItem>,
      <ToggleGroupItem aria-label="Underline" key="underline" value="underline">
        <Underline />
      </ToggleGroupItem>,
    ],
    defaultValue: ["bold"],
    type: "multiple",
    variant: "outline",
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await userEvent.keyboard("{ArrowRight}");
    await waitFor(() => expect(canvas.getByRole("button", { name: "Italic" })).toHaveFocus());
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getAllByRole("button", { pressed: true })).toHaveLength(2);
  },
};

export const Disabled: Story = {
  args: { ...Single.args, disabled: true },
};

export const AllVariants: StoryObj = {
  render: () => <StoryGallery stories={{ Disabled, default: meta, Multiple, Single }} />,
};
