import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { SectionCarousel } from "./SectionCarousel";
import { research } from "./SectionViews.fixtures";

const meta = {
  args: research,
  component: SectionCarousel,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Carousel",
} satisfies Meta<typeof SectionCarousel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Empty: Story = { args: { items: [] } };
export const NextItem: Story = {
  play: async ({ canvas, userEvent }) => {
    const previous = canvas.getByRole("button", { name: "Previous items" });
    const next = canvas.getByRole("button", { name: "Next items" });
    await waitFor(() => expect(next).toBeEnabled());
    await expect(previous).toBeDisabled();
    await userEvent.click(next);
    await waitFor(() => expect(previous).toBeEnabled());
    await userEvent.click(previous);
    await waitFor(() => expect(previous).toBeDisabled());
  },
  render: (args) => (
    <div className="max-w-sm">
      <SectionCarousel {...args} />
    </div>
  ),
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Empty, NextItem }} wide />,
};
