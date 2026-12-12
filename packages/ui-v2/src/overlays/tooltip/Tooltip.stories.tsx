import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Tooltip, TooltipContent, TooltipTrigger } from "./Tooltip";

const meta = {
  args: {
    children: "Save for later",
    side: "top",
  },
  component: TooltipContent,
  decorators: [
    (Story, context) =>
      context.name === "Default" ? (
        <Tooltip defaultOpen>
          <TooltipTrigger asChild>
            <Button aria-label="Save for later" size="icon" variant="outline">
              <span aria-hidden>S</span>
            </Button>
          </TooltipTrigger>
          <Story />
        </Tooltip>
      ) : (
        <Story />
      ),
  ],
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Tooltip",
} satisfies Meta<typeof TooltipContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-2 place-items-center gap-(--spacing-xl) p-(--spacing-xl)">
      {(["top", "right", "bottom", "left"] as const).map((side) => (
        <Tooltip defaultOpen key={side}>
          <TooltipTrigger asChild>
            <Button aria-label={`Tooltip ${side}`} size="icon" variant="outline">
              <span aria-hidden>{side.charAt(0).toUpperCase()}</span>
            </Button>
          </TooltipTrigger>
          <TooltipContent side={side}>{`Opens ${side}`}</TooltipContent>
        </Tooltip>
      ))}
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Save for later" })).toHaveFocus();
  },
  render: () => (
    <Tooltip delayDuration={0}>
      <TooltipTrigger asChild>
        <Button aria-label="Save for later" size="icon" variant="outline">
          <span aria-hidden>S</span>
        </Button>
      </TooltipTrigger>
      <TooltipContent>Save for later</TooltipContent>
    </Tooltip>
  ),
};

export const Open: Story = {
  ...Interaction,
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Save for later" })).toHaveFocus();
    await waitFor(async () =>
      expect(await within(document.body).findByRole("tooltip")).toBeVisible(),
    );
  },
};
