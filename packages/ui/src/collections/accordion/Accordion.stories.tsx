import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";
import { AccordionCollection } from "./AccordionCollection";

const items = (
  <>
    <AccordionItem value="settings">
      <AccordionTrigger>How do I update my settings?</AccordionTrigger>
      <AccordionContent>
        Open your preferences to change what appears in the workspace.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="visibility">
      <AccordionTrigger>Who can see my page?</AccordionTrigger>
      <AccordionContent>Only published pages are public.</AccordionContent>
    </AccordionItem>
  </>
);

function Demo() {
  return (
    <div className="w-[364px] max-w-full">
      <Accordion collapsible type="single">
        {items}
      </Accordion>
    </div>
  );
}

const accordionStory = {
  render: () => <Demo />,
} satisfies Meta<typeof Demo>;

const meta = {
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Collections/Accordion",
} satisfies Meta<typeof Demo>;

export default meta;

type AccordionStory = StoryObj<typeof accordionStory>;

export const Default: AccordionStory = {
  ...accordionStory,
};

export const Multiple: AccordionStory = {
  ...accordionStory,
  render: () => (
    <div className="w-[364px] max-w-full">
      <Accordion type="multiple">{items}</Accordion>
    </div>
  ),
};

export const Interaction: AccordionStory = {
  ...accordionStory,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "How do I update my settings?" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(/Open your preferences/)).toBeVisible();
  },
};

export const AllVariants: AccordionStory = {
  ...accordionStory,
  render: () => (
    <VariantGallery
      variants={[
        [
          "One section open",
          <Accordion collapsible defaultValue="settings" key="one-section-open" type="single">
            {items}
          </Accordion>,
        ],
        [
          "Multiple sections open",
          <Accordion
            defaultValue={["invite", "roles"]}
            key="multiple-sections-open"
            type="multiple"
          >
            <AccordionItem value="invite">
              <AccordionTrigger>How do I invite a teammate?</AccordionTrigger>
              <AccordionContent>Open the team settings and choose Invite.</AccordionContent>
            </AccordionItem>
            <AccordionItem value="roles">
              <AccordionTrigger>Which roles can publish a page?</AccordionTrigger>
              <AccordionContent>Owners and editors can publish pages.</AccordionContent>
            </AccordionItem>
          </Accordion>,
        ],
      ]}
    />
  ),
};

const accordionCollectionItems = [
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

const accordionCollectionStory = {
  args: {
    defaultOpenItemId: "small",
    items: accordionCollectionItems,
    label: "Frequently asked questions",
    presentation: "plain",
  },
  render: (args) => (
    <div className={args.presentation === "numbered" ? "max-w-[1080px]" : "max-w-[720px]"}>
      <AccordionCollection {...args} />
    </div>
  ),
} satisfies Meta<typeof AccordionCollection>;

type AccordionCollectionStory = StoryObj<
  typeof accordionCollectionStory & { component: typeof AccordionCollection }
>;

export const AccordionCollectionPlain: AccordionCollectionStory = {
  ...accordionCollectionStory,
};

export const AccordionCollectionChapters: AccordionCollectionStory = {
  ...accordionCollectionStory,
  args: {
    defaultOpenItemId: "research",
    items: [
      {
        content: "We interviewed twelve readers about how they find reports.",
        id: "research",
        title: "Research",
      },
      {
        content: "Most readers start with the publication date.",
        id: "findings",
        title: "Findings",
      },
    ],
    label: "Report chapters",
    presentation: "chapter",
    type: "single",
  },
  play: async ({ canvas, userEvent }) => {
    const first = canvas.getByRole("button", { name: /Research/ });
    const second = canvas.getByRole("button", { name: /Findings/ });
    await expect(first).toHaveAttribute("aria-expanded", "true");
    await userEvent.tab();
    await userEvent.keyboard("{ArrowDown}");
    await expect(second).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    await expect(first).toHaveAttribute("aria-expanded", "false");
    await expect(canvas.getByText(/Most readers/)).toBeVisible();
  },
};

export const AccordionCollectionNumbered: AccordionCollectionStory = {
  ...accordionCollectionStory,
  args: { ...accordionCollectionStory.args, presentation: "numbered" },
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
export const AccordionCollectionReveal: AccordionCollectionStory = {
  ...accordionCollectionStory,
  args: { ...accordionCollectionStory.args, defaultOpenItemId: undefined, presentation: "reveal" },
};

export const AccordionCollectionSingle: AccordionCollectionStory = {
  ...accordionCollectionStory,
  args: { ...accordionCollectionStory.args, type: "single" },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "How do we work together?" }));
    await expect(
      canvas.getByRole("button", { name: "Can we start with a small project?" }),
    ).toHaveAttribute("aria-expanded", "false");
  },
};

function questionsFor(group: string) {
  return accordionCollectionItems.map((item) => ({
    ...item,
    title: (
      <>
        {item.title}
        <span className="sr-only"> ({group})</span>
      </>
    ),
  }));
}

export const AccordionCollectionAllVariants: AccordionCollectionStory = {
  ...accordionCollectionStory,
  render: () => (
    <VariantGallery
      variants={[
        [
          "Plain, multiple open",
          <AccordionCollection
            key="plain-multiple-open"
            {...accordionCollectionStory.args}
            items={questionsFor("plain questions")}
            label="Plain questions"
          />,
        ],
        [
          "Single open",
          <AccordionCollection
            key="single-open"
            {...accordionCollectionStory.args}
            items={questionsFor("single-open questions")}
            label="Single-open questions"
            type="single"
          />,
        ],
        [
          "Numbered",
          <AccordionCollection
            key="numbered"
            {...accordionCollectionStory.args}
            items={questionsFor("numbered questions")}
            label="Numbered questions"
            presentation="numbered"
          />,
        ],
        [
          "Reveal",
          <AccordionCollection
            key="reveal"
            {...accordionCollectionStory.args}
            items={questionsFor("reveal questions")}
            label="Reveal questions"
            presentation="reveal"
          />,
        ],
        [
          "Compact",
          <AccordionCollection
            key="compact"
            {...accordionCollectionStory.args}
            items={questionsFor("compact questions")}
            label="Compact questions"
            presentation="compact"
          />,
        ],
        [
          "Editorial",
          <AccordionCollection
            key="editorial"
            {...accordionCollectionStory.args}
            items={questionsFor("editorial questions")}
            label="Editorial questions"
            presentation="editorial"
          />,
        ],
        [
          "Chapter",
          <AccordionCollection
            key="chapter"
            {...accordionCollectionStory.args}
            items={questionsFor("chapter questions")}
            label="Chapter questions"
            presentation="chapter"
          />,
        ],
        [
          "Standalone",
          <AccordionCollection
            key="standalone"
            {...accordionCollectionStory.args}
            items={questionsFor("standalone questions")}
            label="Standalone questions"
            presentation="standalone"
          />,
        ],
      ]}
    />
  ),
};
