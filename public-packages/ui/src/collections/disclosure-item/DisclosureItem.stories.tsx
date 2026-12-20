import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";
import { DisclosureItem } from "./DisclosureItem";

const disclosureItemStory = {
  args: {
    children:
      "Yes. Start with one clear goal, such as a research sprint or a key product flow. We can agree the scope and deliverables before expanding the work.",
    title: "Can we start with a small project?",
  },
  render: (args) => (
    <div className="max-w-[720px]">
      <DisclosureItem {...args} />
    </div>
  ),
} satisfies Meta<typeof DisclosureItem>;

const meta = {
  component: DisclosureItem,
  parameters: { layout: "padded" },
  subcomponents: { Collapsible },
  title: "UI/Collections/Disclosure Item",
} satisfies Meta<typeof DisclosureItem>;

export default meta;

type DisclosureItemStory = StoryObj<
  typeof disclosureItemStory & { component: typeof DisclosureItem }
>;

export const Closed: DisclosureItemStory = {
  ...disclosureItemStory,
};

export const Open: DisclosureItemStory = {
  ...disclosureItemStory,
  args: { ...disclosureItemStory.args, defaultOpen: true },
};

const numbered = {
  number: "01",
  presentation: "numbered",
  title: "How long does a project take?",
} as const;

export const Numbered: DisclosureItemStory = {
  ...disclosureItemStory,
  args: {
    ...disclosureItemStory.args,
    ...numbered,
    children: "A focused design sprint usually takes two weeks.",
  },
  render: (args) => (
    <div className="max-w-[744px]">
      <DisclosureItem {...args} />
    </div>
  ),
};

export const NumberedOpen: DisclosureItemStory = {
  ...disclosureItemStory,
  ...Numbered,
  args: { ...disclosureItemStory.args, ...Numbered.args, defaultOpen: true },
};

/** In a narrow column the card's padding and chevron shrink with the card. */
export const NumberedNarrow: DisclosureItemStory = {
  ...disclosureItemStory,
  ...NumberedOpen,
  render: (args) => (
    <div className="max-w-[320px]">
      <DisclosureItem {...args} />
    </div>
  ),
};

/** Hover, focus or the arrow opens a card, as in the questions on the home page. */
export const Reveal: DisclosureItemStory = {
  ...disclosureItemStory,
  args: { ...disclosureItemStory.args, presentation: "reveal" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: "Show details" });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

export const Chapter: DisclosureItemStory = {
  ...disclosureItemStory,
  args: {
    ...disclosureItemStory.args,
    children: "We interviewed twelve readers about how they find reports.",
    number: "01",
    presentation: "chapter",
    title: "Research",
  },
};

export const ChapterOpen: DisclosureItemStory = {
  ...Chapter,
  args: { ...Chapter.args, defaultOpen: true },
};

export const ChapterNarrow: DisclosureItemStory = {
  ...Chapter,
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button", { name: /Research/ });
    await userEvent.tab();
    await expect(trigger).toHaveFocus();
    await userEvent.keyboard("{Enter}");
    const answer = canvas.getByRole("region", { name: /Research/ });
    await expect(answer).toBeVisible();
    await expect(trigger).toHaveAttribute("aria-controls", answer.id);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(trigger).not.toHaveClass("numbered-question");
  },
  render: (args) => (
    <div className="max-w-[343px]">
      <DisclosureItem {...args} />
    </div>
  ),
};

export const Editorial: DisclosureItemStory = {
  ...disclosureItemStory,
  args: { ...disclosureItemStory.args, presentation: "editorial" },
};

export const Compact: DisclosureItemStory = {
  ...disclosureItemStory,
  args: { ...disclosureItemStory.args, presentation: "compact" },
};

export const Standalone: DisclosureItemStory = {
  ...disclosureItemStory,
  args: { ...disclosureItemStory.args, presentation: "standalone" },
  play: async ({ canvas, userEvent }) => {
    const trigger = canvas.getByRole("button");
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
  },
};

export const AllVariants: DisclosureItemStory = {
  ...disclosureItemStory,
  render: () => (
    <VariantGallery
      variants={[
        ["Plain, closed", <DisclosureItem key="plain-closed" {...disclosureItemStory.args} />],
        [
          "Plain, open",
          <DisclosureItem key="plain-open" {...disclosureItemStory.args} defaultOpen />,
        ],
        [
          "Compact",
          <DisclosureItem
            defaultOpen
            key="compact"
            presentation="compact"
            title="Where are my drafts?"
          >
            Open your workspace to see saved drafts.
          </DisclosureItem>,
        ],
        [
          "Editorial",
          <DisclosureItem
            defaultOpen
            key="editorial"
            presentation="editorial"
            title="How often is the journal updated?"
          >
            New essays are published every month.
          </DisclosureItem>,
        ],
        [
          "Chapter",
          <DisclosureItem
            key="chapter"
            {...disclosureItemStory.args}
            {...Chapter.args}
            defaultOpen
          />,
        ],
        [
          "Standalone",
          <DisclosureItem
            defaultOpen
            key="standalone"
            presentation="standalone"
            title="What can I export?"
          >
            Download a PDF of your published portfolio.
          </DisclosureItem>,
        ],
        [
          "Numbered",
          <DisclosureItem
            key="numbered"
            {...disclosureItemStory.args}
            {...Numbered.args}
            defaultOpen
          />,
        ],
        [
          "Reveal",
          <DisclosureItem
            defaultOpen
            key="reveal"
            presentation="reveal"
            title="What is included in the handover?"
          >
            You receive the source files and a walkthrough.
          </DisclosureItem>,
        ],
      ]}
    />
  ),
};

const collapsibleStory = {
  args: {
    defaultOpen: false,
  },
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <div className="mx-auto w-full max-w-60">
          <Story />
        </div>
      ),
  ],
  render: (args) => (
    <Collapsible {...args}>
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
    </Collapsible>
  ),
} satisfies Meta<typeof Collapsible>;

type CollapsibleStory = StoryObj<typeof collapsibleStory & { component: typeof Collapsible }>;

export const CollapsibleDefault: CollapsibleStory = {
  ...collapsibleStory,
};

export const CollapsibleOpen: CollapsibleStory = {
  ...collapsibleStory,
  args: { ...collapsibleStory.args, defaultOpen: true },
};

export const CollapsibleInteraction: CollapsibleStory = {
  ...collapsibleStory,
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Advanced settings" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Manage additional page settings.")).toBeVisible();
  },
};

export const CollapsibleAllVariants: CollapsibleStory = {
  ...collapsibleStory,
  parameters: { layout: "padded", variantGallery: true },
  render: () => (
    <VariantGallery
      variants={(
        [
          ["Closed", false, false],
          ["Open", true, false],
          ["Disabled", false, true],
        ] as const
      ).map(([label, defaultOpen, disabled]) => [
        label,
        <Collapsible defaultOpen={defaultOpen} disabled={disabled} key={label}>
          <CollapsibleTrigger>{`Advanced settings · ${label}`}</CollapsibleTrigger>
          <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
        </Collapsible>,
      ])}
    />
  ),
};
