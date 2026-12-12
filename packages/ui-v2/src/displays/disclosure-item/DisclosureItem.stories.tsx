import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { DisclosureItem } from "./DisclosureItem";

const meta = {
  args: {
    children:
      "Yes. Start with one clear goal, such as a research sprint or a key product flow. We can agree the scope and deliverables before expanding the work.",
    title: "Can we start with a small project?",
  },
  component: DisclosureItem,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[720px]">
      <DisclosureItem {...args} />
    </div>
  ),
  title: "UI V2/Displays/Disclosure Item",
} satisfies Meta<typeof DisclosureItem>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Closed: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
};

const numbered = {
  number: "01",
  presentation: "numbered",
  title: "How long does a project take?",
} as const;

export const Numbered: Story = {
  args: { ...numbered, children: "A focused design sprint usually takes two weeks." },
  render: (args) => (
    <div className="max-w-[744px]">
      <DisclosureItem {...args} />
    </div>
  ),
};

export const NumberedOpen: Story = { ...Numbered, args: { ...Numbered.args, defaultOpen: true } };

/** In a narrow column the card's padding and chevron shrink with the card. */
export const NumberedNarrow: Story = {
  ...NumberedOpen,
  render: (args) => (
    <div className="max-w-[320px]">
      <DisclosureItem {...args} />
    </div>
  ),
};

/** Hover, focus or the arrow opens a card, as in the questions on the home page. */
export const Reveal: Story = {
  args: { presentation: "reveal" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Show details" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};
