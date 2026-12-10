import type { Meta, StoryObj } from "@storybook/react-vite";

import { AccordionCollection } from "./AccordionCollection";

const items = [
  {
    content:
      "Yes. Start with one clear goal, such as a research sprint or a key product flow. We can agree the scope and deliverables before expanding the work.",
    id: "small",
    title: "Can we start with a small project?",
  },
  {
    content: "We agree a weekly rhythm, a shared board and one review call per milestone.",
    id: "work",
    title: "How do we work together?",
  },
  {
    content: "Source files, a short report and a handover session.",
    id: "receive",
    title: "What will I receive?",
  },
];

const meta = {
  args: {
    defaultOpenItemId: "small",
    items,
    label: "Frequently asked questions",
    presentation: "plain",
  },
  component: AccordionCollection,
  parameters: { layout: "padded" },
  render: (args) => (
    <div className="max-w-[720px]">
      <AccordionCollection {...args} />
    </div>
  ),
  title: "UI V2/Displays/Accordion Collection",
} satisfies Meta<typeof AccordionCollection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Plain: Story = {};

export const Numbered: Story = {
  args: { presentation: "numbered" },
};

/** Hover, focus or the arrow opens a card, as in the questions on the home page. */
export const Reveal: Story = {
  args: { defaultOpenItemId: undefined, presentation: "reveal" },
};
