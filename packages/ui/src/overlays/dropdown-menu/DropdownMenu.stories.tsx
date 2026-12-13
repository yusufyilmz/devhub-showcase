import type { Meta, StoryObj } from "@storybook/react-vite";
import { Archive, Copy, Trash2 } from "lucide-react";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { Button } from "../../actions/button";
import { VariantGallery } from "../../story-helpers/VariantGallery";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "./DropdownMenu";

const documentActions = (
  <DropdownMenuGroup>
    <DropdownMenuItem icon={<Copy aria-hidden />} shortcut="⌘D">
      Duplicate
    </DropdownMenuItem>
    <DropdownMenuItem icon={<Archive aria-hidden />}>Archive</DropdownMenuItem>
    <DropdownMenuSeparator />
    <DropdownMenuItem destructive disabled icon={<Trash2 aria-hidden />}>
      Delete
    </DropdownMenuItem>
  </DropdownMenuGroup>
);

const meta = {
  args: {
    align: "start",
    label: "Document",
  },
  component: DropdownMenuContent,
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <DropdownMenu defaultOpen={context.name === "Default"}>
          <DropdownMenuTrigger asChild>
            <Button aria-label="Document actions" presentation="icon" variant="ghost">
              <span aria-hidden>…</span>
            </Button>
          </DropdownMenuTrigger>
          <Story />
        </DropdownMenu>
      ),
  ],
  parameters: { layout: "centered" },
  render: (args) => <DropdownMenuContent {...args}>{documentActions}</DropdownMenuContent>,
  tags: ["autodocs"],
  title: "UI/Overlays/Dropdown Menu",
} satisfies Meta<typeof DropdownMenuContent>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Document actions" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
  },
};

export const Open: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Document actions" }));
    await waitFor(async () => expect(await within(document.body).findByRole("menu")).toBeVisible());
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded", variantGallery: true },
  render: (args) => (
    <VariantGallery
      variants={(
        [
          ["Standard", "standard", "start"],
          ["Rounded", "rounded", "start"],
          ["Center aligned", "standard", "center"],
          ["End aligned", "standard", "end"],
        ] as const
      ).map(([label, itemPresentation, align]) => [
        label,
        <DropdownMenu key={label}>
          <DropdownMenuTrigger asChild>
            <Button variant="outline">{`Document actions · ${label}`}</Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent {...args} align={align} itemPresentation={itemPresentation}>
            {documentActions}
          </DropdownMenuContent>
        </DropdownMenu>,
      ])}
    />
  ),
};
