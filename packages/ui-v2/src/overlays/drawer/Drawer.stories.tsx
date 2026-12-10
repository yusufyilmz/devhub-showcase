import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { Drawer, DrawerClose, DrawerContent, DrawerTrigger } from "./Drawer";

const meta = {
  args: {
    description: "Choose how this workspace looks.",
    direction: "bottom",
    title: "Display options",
  },
  component: DrawerContent,
  decorators: [
    (Story, context) => (
      <Drawer
        defaultOpen={context.name !== "Directions" && !context.parameters.startClosed}
        direction={context.args.direction}
      >
        <Story />
      </Drawer>
    ),
  ],
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Overlays/Drawer",
} satisfies Meta<typeof DrawerContent>;
export default meta;
type Story = StoryObj<typeof meta>;

const actions = (
  <DrawerClose asChild>
    <Button>Done</Button>
  </DrawerClose>
);

export const Default: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
};

export const Directions: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <div className="flex flex-wrap gap-(--spacing-sm)">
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

export const Interaction: Story = {
  args: { actions, children: "Theme, density and motion preferences." },
  play: async () => {
    await userEvent.keyboard("{Escape}");
    await waitFor(() => expect(within(document.body).queryByRole("dialog")).toBeNull());
  },
};

export const Compact: Story = {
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
