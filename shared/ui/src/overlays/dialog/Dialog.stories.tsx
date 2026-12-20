import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { figmaDesign } from "../../story-helpers/figmaDesign";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogPanel,
  DialogTitle,
  DialogTrigger,
} from "./Dialog";

const meta = {
  args: {
    description: "Review the changes before saving this draft.",
    size: "md",
    title: "Save changes?",
  },
  component: DialogContent,
  decorators: [
    (Story, { parameters }) =>
      parameters.variantGallery ? (
        <Story />
      ) : (
        <Dialog defaultOpen={!parameters.startClosed}>
          <DialogTrigger asChild>
            <Button variant="outline">Open dialog</Button>
          </DialogTrigger>
          <Story />
        </Dialog>
      ),
  ],
  parameters: { design: figmaDesign("173:978"), layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Overlays/Dialog",
} satisfies Meta<typeof DialogContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <>
    <DialogClose asChild>
      <Button variant="outline">Cancel</Button>
    </DialogClose>
    <DialogClose asChild>
      <Button>Save changes</Button>
    </DialogClose>
  </>
);

export const Default: Story = {
  args: {
    actions,
    children: "Draft · Website homepage",
  },
  parameters: { design: figmaDesign("173:979") },
};

export const Variants: Story = {
  args: { ...Default.args, size: "md" },
};

export const NoDescription: Story = {
  args: { actions, children: "Draft · Website homepage", showDescription: false },
};

export const Interaction: Story = {
  args: { actions, children: "Draft · Website homepage" },
  parameters: { startClosed: true },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Open dialog" });
    const portal = within(document.body);
    await userEvent.click(trigger);
    const dialog = within(await portal.findByRole("dialog", { name: "Save changes?" }));
    await expect(dialog.getByRole("button", { name: "Close" })).toHaveFocus();
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(portal.queryByRole("dialog")).toBeNull());
    await waitFor(() => expect(trigger).toHaveFocus());
  },
};

export const Small: Story = {
  args: { ...Default.args, size: "sm" },
  parameters: { design: figmaDesign("173:995") },
};
export const Large: Story = {
  args: { ...Default.args, size: "lg" },
  parameters: { design: figmaDesign("173:1011") },
};

export const Compact: Story = {
  ...Small,
  globals: { viewport: { isRotated: false, value: "phone" } },
};

export const Copper: Story = {
  ...Compact,
  args: { actions, size: "sm" },
  globals: { ...Compact.globals, brand: "copper", mode: "light" },
};

export const AllVariants: Story = {
  parameters: { layout: "padded", variantGallery: true },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Small", "sm", true, true],
          ["Medium", "md", true, true],
          ["Large", "lg", true, true],
          ["Description visually hidden", "md", false, true],
          ["Without close button", "md", true, false],
        ] as const
      ).map(([label, size, showDescription, showCloseButton]) => [
        label,
        <Dialog key={label}>
          <DialogTrigger asChild>
            <Button variant="outline">{`Open · ${label}`}</Button>
          </DialogTrigger>
          <DialogContent
            {...args}
            actions={actions}
            showCloseButton={showCloseButton}
            showDescription={showDescription}
            size={size}
          >
            Draft · Website homepage
          </DialogContent>
        </Dialog>,
      ])}
    />
  ),
};

export const CustomHeader: Story = {
  play: async ({ userEvent, canvasElement }) => {
    const page = within(canvasElement.ownerDocument.body);
    await waitFor(() =>
      expect(page.getByRole("dialog", { name: "Review your draft" })).toBeVisible(),
    );
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(page.queryByRole("dialog")).toBeNull());
  },
  render: () => (
    <DialogPanel onPointerDownOutside={(event) => event.preventDefault()}>
      <header className="grid gap-xs pe-xl">
        <DialogTitle>Review your draft</DialogTitle>
        <DialogDescription>Step 3 of 3</DialogDescription>
      </header>
      Check your details before saving.
    </DialogPanel>
  ),
};
