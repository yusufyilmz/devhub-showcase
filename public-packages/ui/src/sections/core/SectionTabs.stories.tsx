import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { SectionTabs } from "./SectionTabs";
import { research } from "./SectionViews.fixtures";

const meta = {
  args: research,
  component: SectionTabs,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Tabs",
} satisfies Meta<typeof SectionTabs>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const Keyboard: Story = {
  play: async ({ canvas, userEvent }) => {
    canvas.getByRole("tab", { name: "Interviews" }).focus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("tab", { name: "Prototypes" })).toHaveFocus();
    await expect(canvas.getByRole("tabpanel", { name: "Prototypes" })).toBeVisible();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Empty, Keyboard }} wide />,
};
