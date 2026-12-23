import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { SectionItemCard } from "./SectionItemCard";

const meta = {
  args: {
    item: { content: "We spoke to twelve local readers.", id: "research", title: "Interviews" },
  },
  component: SectionItemCard,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Section Item Card",
} satisfies Meta<typeof SectionItemCard>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Disclosure: Story = {
  args: { accordion: true },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Interviews"));
    await expect(canvas.getByText("We spoke to twelve local readers.")).toBeVisible();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, Disclosure, default: meta }} wide />,
};
