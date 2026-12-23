import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { FAQList } from "./FAQList";

const meta = {
  args: {
    className: "mx-auto max-w-xl",
    items: [
      {
        answer: "Choose a viewing time on the lot page.",
        question: "Can I view a lot before bidding?",
      },
      {
        answer: "Bring your receipt to the collection desk.",
        question: "How do I collect my purchase?",
      },
    ],
  },
  component: FAQList,
  title: "UI/Collections/FAQ List",
} satisfies Meta<typeof FAQList>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Questions: Story = {};

export const Disclosure: Story = {
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /view a lot/ });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await userEvent.keyboard("{Escape}");
    await expect(trigger).toHaveAttribute("aria-expanded", "false");
    await expect(trigger).toHaveFocus();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Disclosure, default: meta, Questions }} />,
};
