import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { ScrollArea } from "./ScrollArea";

const rows = [
  "Draft overview",
  "Project settings",
  "Publishing options",
  "Advanced settings",
  "Revision history",
  "Contact preferences",
  "Export archive",
];

const meta = {
  args: {
    children: (
      <ul className="m-0 flex list-none flex-col gap-sm p-md text-sm text-foreground">
        {rows.map((row) => (
          <li key={row}>{row}</li>
        ))}
      </ul>
    ),
    className: "h-28 w-60",
    viewportLabel: "Page settings",
  },
  component: ScrollArea,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Layout/Scroll Area",
} satisfies Meta<typeof ScrollArea>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Unlabeled: Story = {
  args: { viewportLabel: undefined },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: (args) => (
    <VariantGallery
      variants={[
        ["Named region", <ScrollArea key="Named region" {...args} className="h-28 w-full" />],
        [
          "Without a region name",
          <ScrollArea
            key="Without a region name"
            {...args}
            className="h-28 w-full"
            viewportLabel={undefined}
          />,
        ],
      ]}
    />
  ),
};
