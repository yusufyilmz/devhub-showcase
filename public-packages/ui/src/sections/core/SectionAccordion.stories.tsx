import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { SectionAccordion } from "./SectionAccordion";
import { research } from "./SectionViews.fixtures";

const meta = {
  args: research,
  component: SectionAccordion,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Accordion",
} satisfies Meta<typeof SectionAccordion>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const InitiallyOpen: Story = {
  args: { defaultOpenItemId: "interviews" },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("We spoke to twelve local readers.")).toBeVisible();
    await userEvent.click(canvas.getByText("Interviews"));
    await expect(canvas.getByText("We spoke to twelve local readers.")).not.toBeVisible();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Empty, InitiallyOpen }} wide />,
};
