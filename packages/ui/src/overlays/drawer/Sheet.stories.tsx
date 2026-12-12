import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./index";

const meta = {
  args: {
    description: "Choose how this workspace looks.",
    showCloseButton: true,
    side: "right",
    title: "Display options",
  },
  component: SheetContent,
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <Sheet defaultOpen={context.name !== "Sides" && !context.parameters.startClosed}>
          <Story />
        </Sheet>
      ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Overlays/Drawer/Sheet",
} satisfies Meta<typeof SheetContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <SheetClose asChild>
    <Button>Apply</Button>
  </SheetClose>
);

export const Default: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
};

export const Sides: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-sm">
      {(["right", "top", "bottom", "left"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline">{side}</Button>
          </SheetTrigger>
          <SheetContent
            actions={actions}
            description="Choose how this workspace looks."
            side={side}
            title={`Sheet from ${side}`}
          >
            Theme and density.
          </SheetContent>
        </Sheet>
      ))}
    </div>
  ),
};

export const WithoutCloseButton: Story = {
  args: { actions, children: "Use Apply to close.", showCloseButton: false },
};

export const Interaction: Story = {
  ...Default,
  parameters: { startClosed: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open sheet" });
    const portal = within(document.body);
    await userEvent.click(trigger);
    const dialog = await portal.findByRole("dialog", { name: "Display options" });
    await expect(within(dialog).getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    await expect(trigger).toHaveFocus();
  },
  render: (args) => (
    <>
      <SheetTrigger asChild>
        <Button variant="outline">Open sheet</Button>
      </SheetTrigger>
      <SheetContent {...args} />
    </>
  ),
};

export const CopperTop: Story = {
  args: { ...Default.args, side: "top" },
  globals: { brand: "copper", mode: "light" },
};

export const AllVariants: Story = {
  parameters: { layout: "padded", variantGallery: true },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Right", "right", true],
          ["Top", "top", true],
          ["Bottom", "bottom", true],
          ["Left", "left", true],
          ["Without close button", "right", false],
        ] as const
      ).map(([label, side, showCloseButton]) => [
        label,
        <Sheet key={label}>
          <SheetTrigger asChild>
            <Button variant="outline">{`Open · ${label}`}</Button>
          </SheetTrigger>
          <SheetContent {...args} actions={actions} showCloseButton={showCloseButton} side={side}>
            Theme, density and motion preferences.
          </SheetContent>
        </Sheet>,
      ])}
    />
  ),
};
