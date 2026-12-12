import type { Meta, StoryObj } from "@storybook/react-vite";

import { FolderStack } from "./FolderStack";

const meta = {
  args: {
    entries: [
      {
        content: <p className="p-md">Final plans and notes for the reading room renovation.</p>,
        id: "plans",
        metadata: "June 2025",
        title: "Reading room plans",
      },
      {
        content: <p className="p-md">Examples of lettering used on the library signs.</p>,
        id: "signage",
        metadata: "April 2025",
        title: "Sign designs",
      },
      {
        content: <p className="p-md">Swatches for the shelves, floor and reading tables.</p>,
        id: "materials",
        metadata: "February 2025",
        title: "Material samples",
      },
    ],
    label: "Library documents",
    resetLabel: "Reset document order",
  },
  component: FolderStack,
  title: "UI Old/Display/Folder Stack",
} satisfies Meta<typeof FolderStack>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Vertical: Story = {};

export const Horizontal: Story = {
  args: { direction: "horizontal" },
};
