import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { FolderStack, type FolderStackEntry } from "./FolderStack";

const entries: FolderStackEntry[] = [
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Sign designs for the fictional Atlas studio, approved in May.
      </p>
    ),
    id: "signs",
    metadata: "May 2025",
    title: "Sign designs",
  },
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Reading room plans with seating zones and quiet corners.
      </p>
    ),
    id: "reading",
    metadata: "June 2025",
    title: "Reading room plans",
  },
  {
    content: (
      <p className="text-sm text-muted-foreground">
        Material samples for finishes, textiles and the wood palette.
      </p>
    ),
    id: "samples",
    title: "Material samples",
  },
];

const meta = {
  args: { entries, label: "Project folders", resetLabel: "Reset order" },
  component: FolderStack,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-2xl">
      <FolderStack {...args} />
    </div>
  ),
  tags: ["autodocs"],
  title: "UI v2/Displays/FolderStack",
} satisfies Meta<typeof FolderStack>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Horizontal: Story = { args: { direction: "horizontal" } };

export const Interaction: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: /Reading room plans/ }));
    await expect(canvas.getByRole("button", { name: /Reading room plans/ })).toHaveAttribute(
      "aria-expanded",
      "true",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Reset order" }));
  },
};
