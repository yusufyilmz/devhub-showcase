import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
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
  title: "UI/Overlays/Tooltip",
} satisfies Meta<typeof TooltipContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="grid grid-cols-2 place-items-center gap-xl p-xl">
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

export const WithoutArrow: Story = {
  args: { arrow: false, children: "Open the preview" },
  render: (args) => (
    <Tooltip open>
      <TooltipTrigger asChild>
        <Button variant="outline">Preview</Button>
      </TooltipTrigger>
      <TooltipContent {...args} />
    </Tooltip>
  ),
};

export const PointerTracking: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Preview" });
    const portal = within(document.body);
    await userEvent.hover(trigger);
    await expect(await portal.findByRole("tooltip")).toHaveTextContent("Preview the page");
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("tooltip")).toBeNull());
  },
  render: () => (
    <Tooltip delayDuration={0} followPointer>
      <TooltipTrigger asChild>
        <Button variant="outline">Preview</Button>
      </TooltipTrigger>
      <TooltipContent side="bottom">Preview the page</TooltipContent>
    </Tooltip>
  ),
};

export const DisabledHint: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.tab();
    await expect(canvas.getByRole("button", { name: "Preview" })).toHaveFocus();
    await expect(within(document.body).queryByRole("tooltip")).toBeNull();
  },
  render: () => (
    <Tooltip disabled>
      <TooltipTrigger asChild>
        <Button variant="outline">Preview</Button>
      </TooltipTrigger>
      <TooltipContent>Preview the page</TooltipContent>
    </Tooltip>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Top", "top", true, false, false],
          ["Right", "right", true, false, false],
          ["Bottom", "bottom", true, false, false],
          ["Left", "left", true, false, false],
          ["Without arrow", "top", false, false, false],
          ["Pointer tracking", "bottom", true, true, false],
          ["Hint disabled", "top", true, false, true],
        ] as const
      ).map(([label, side, arrow, followPointer, disabled]) => [
        label,
        <Tooltip delayDuration={0} disabled={disabled} followPointer={followPointer} key={label}>
          <TooltipTrigger asChild>
            <Button variant="outline">{`Preview · ${label}`}</Button>
          </TooltipTrigger>
          <TooltipContent {...args} arrow={arrow} side={side}>
            Preview the page
          </TooltipContent>
        </Tooltip>,
      ])}
    />
  ),
};
