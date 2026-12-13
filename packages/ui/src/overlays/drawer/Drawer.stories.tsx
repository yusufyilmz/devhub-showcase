import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./Drawer";
import { Sheet, SheetClose, SheetContent, SheetTrigger } from "./index";

const drawerStory = {
  args: {
    description: "Choose how this workspace looks.",
    direction: "bottom",
    title: "Display options",
  },
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <Drawer
          defaultOpen={context.name !== "Directions" && !context.parameters.startClosed}
          direction={context.args.direction}
        >
          <Story />
        </Drawer>
      ),
  ],
} satisfies Meta<typeof DrawerContent>;

const meta = {
  component: DrawerContent,
  parameters: { layout: "fullscreen" },
  subcomponents: { SheetContent },
  tags: ["autodocs"],
  title: "UI/Overlays/Drawer",
} satisfies Meta<typeof DrawerContent>;

export default meta;

type DrawerStory = StoryObj<typeof drawerStory & { component: typeof DrawerContent }>;

const actions = (
  <DrawerClose asChild>
    <Button>Done</Button>
  </DrawerClose>
);

export const Default: DrawerStory = {
  ...drawerStory,
  args: { ...drawerStory.args, actions, children: "Theme, density and motion preferences." },
};

export const Directions: DrawerStory = {
  ...drawerStory,
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-sm">
      {(["bottom", "top", "right", "left"] as const).map((direction) => (
        <Drawer direction={direction} key={direction}>
          <DrawerTrigger asChild>
            <Button variant="outline">{direction}</Button>
          </DrawerTrigger>
          <DrawerContent
            actions={actions}
            description="Choose how this workspace looks."
            direction={direction}
            title={`Drawer from ${direction}`}
          >
            Theme and density.
          </DrawerContent>
        </Drawer>
      ))}
    </div>
  ),
};

export const Interaction: DrawerStory = {
  ...drawerStory,
  args: { ...drawerStory.args, actions, children: "Theme, density and motion preferences." },
  play: async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull());
  },
};

export const Compact: DrawerStory = {
  ...drawerStory,
  globals: { viewport: { isRotated: false, value: "phone" } },
  parameters: { startClosed: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "View display options" }));
    await expect(
      await within(document.body).findByRole("dialog", { name: "Display options" }),
    ).toBeVisible();
  },
  render: () => (
    <Drawer>
      <DrawerTrigger asChild>
        <Button variant="outline">View display options</Button>
      </DrawerTrigger>
      <DrawerContent
        actions={
          <DrawerClose asChild>
            <Button className="w-full">Done</Button>
          </DrawerClose>
        }
        className="text-center"
        description="Choose how this workspace looks."
        title="Display options"
      />
    </Drawer>
  ),
};

export const DarkLeft: DrawerStory = {
  ...drawerStory,
  args: { ...drawerStory.args, ...Default.args, direction: "left" },
  globals: { mode: "dark" },
};

export const AllVariants: DrawerStory = {
  ...drawerStory,
  parameters: { layout: "padded", variantGallery: true },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Bottom", "bottom", true],
          ["Top", "top", true],
          ["Right", "right", true],
          ["Left", "left", true],
          ["Without handle", "bottom", false],
        ] as const
      ).map(([label, direction, showHandle]) => [
        label,
        <Drawer direction={direction} key={label}>
          <DrawerTrigger asChild>
            <Button variant="outline">{`Open · ${label}`}</Button>
          </DrawerTrigger>
          <DrawerContent {...args} actions={actions} direction={direction} showHandle={showHandle}>
            Theme, density and motion preferences.
          </DrawerContent>
        </Drawer>,
      ])}
    />
  ),
};

const sheetStory = {
  args: {
    description: "Choose how this workspace looks.",
    showCloseButton: true,
    side: "right",
    title: "Display options",
  },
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
  render: (args) => <SheetContent {...args} />,
} satisfies Meta<typeof SheetContent>;

type SheetStory = StoryObj<typeof sheetStory & { component: typeof SheetContent }>;

const sheetActions = (
  <SheetClose asChild>
    <Button>Apply</Button>
  </SheetClose>
);

export const SheetDefault: SheetStory = {
  ...sheetStory,
  args: {
    ...sheetStory.args,
    actions: sheetActions,
    children: "Theme, density and motion preferences.",
  },
};

export const SheetSides: SheetStory = {
  ...sheetStory,
  name: "Sides",
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-sm">
      {(["right", "top", "bottom", "left"] as const).map((side) => (
        <Sheet key={side}>
          <SheetTrigger asChild>
            <Button variant="outline">{side}</Button>
          </SheetTrigger>
          <SheetContent
            actions={sheetActions}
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

export const SheetWithoutCloseButton: SheetStory = {
  ...sheetStory,
  args: {
    ...sheetStory.args,
    actions: sheetActions,
    children: "Use Apply to close.",
    showCloseButton: false,
  },
};

export const SheetInteraction: SheetStory = {
  ...sheetStory,
  ...SheetDefault,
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

export const SheetCopperTop: SheetStory = {
  ...sheetStory,
  args: { ...sheetStory.args, ...SheetDefault.args, side: "top" },
  globals: { brand: "copper", mode: "light" },
};

export const SheetAllVariants: SheetStory = {
  ...sheetStory,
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
          <SheetContent
            {...args}
            actions={sheetActions}
            showCloseButton={showCloseButton}
            side={side}
          >
            Theme, density and motion preferences.
          </SheetContent>
        </Sheet>,
      ])}
    />
  ),
};
