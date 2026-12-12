import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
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
    <div className={args.presentation === "numbered" ? "max-w-[1080px]" : "max-w-[720px]"}>
      <AccordionCollection {...args} />
    </div>
  ),
  title: "UI/Collections/Accordion/Accordion Collection",
} satisfies Meta<typeof AccordionCollection>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Plain: Story = {};

export const Numbered: Story = {
  args: { presentation: "numbered" },
  play: async ({ canvas, userEvent }) => {
    const question = canvas.getByRole("button", { name: /Can we start/ });
    const indicator = question.querySelector('[data-slot="disclosure-indicator"]');
    if (!indicator) throw new Error("Missing disclosure indicator");
    await expect(getComputedStyle(indicator).width).toBe("44px");
    await userEvent.click(question);
    await expect(question).toHaveAttribute("aria-expanded", "false");
    await userEvent.keyboard("{ArrowDown}");
    await expect(canvas.getByRole("button", { name: /How do we/ })).toHaveFocus();
  },
};

/** Hover, focus or the arrow opens a card, as in the questions on the home page. */
export const Reveal: Story = {
  args: { defaultOpenItemId: undefined, presentation: "reveal" },
};

export const Single: Story = {
  args: { type: "single" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "How do we work together?" }));
    await expect(
      canvas.getByRole("button", { name: "Can we start with a small project?" }),
    ).toHaveAttribute("aria-expanded", "false");
  },
};

function questionsFor(group: string) {
  return items.map((item) => ({
    ...item,
    title: (
      <>
        {item.title}
        <span className="sr-only"> ({group})</span>
      </>
    ),
  }));
}

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        [
          "Plain, multiple open",
          <AccordionCollection
            key="plain-multiple-open"
            {...meta.args}
            items={questionsFor("plain questions")}
            label="Plain questions"
          />,
        ],
        [
          "Single open",
          <AccordionCollection
            key="single-open"
            {...meta.args}
            items={questionsFor("single-open questions")}
            label="Single-open questions"
            type="single"
          />,
        ],
        [
          "Numbered",
          <AccordionCollection
            key="numbered"
            {...meta.args}
            items={questionsFor("numbered questions")}
            label="Numbered questions"
            presentation="numbered"
          />,
        ],
        [
          "Reveal",
          <AccordionCollection
            key="reveal"
            {...meta.args}
            items={questionsFor("reveal questions")}
            label="Reveal questions"
            presentation="reveal"
          />,
        ],
        [
          "Compact",
          <AccordionCollection
            key="compact"
            {...meta.args}
            items={questionsFor("compact questions")}
            label="Compact questions"
            presentation="compact"
          />,
        ],
        [
          "Editorial",
          <AccordionCollection
            key="editorial"
            {...meta.args}
            items={questionsFor("editorial questions")}
            label="Editorial questions"
            presentation="editorial"
          />,
        ],
        [
          "Chapter",
          <AccordionCollection
            key="chapter"
            {...meta.args}
            items={questionsFor("chapter questions")}
            label="Chapter questions"
            presentation="chapter"
          />,
        ],
        [
          "Standalone",
          <AccordionCollection
            key="standalone"
            {...meta.args}
            items={questionsFor("standalone questions")}
            label="Standalone questions"
            presentation="standalone"
          />,
        ],
      ]}
    />
  ),
};
