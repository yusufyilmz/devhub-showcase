import { type ReactNode, useRef } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { ScrollProcess, type ScrollProcessStep } from "./index";

const pilot: ScrollProcessStep[] = [
  {
    description: "Choose a starting template or the sections you need.",
    id: "select",
    media: <Preview label="Template and section choices" />,
    title: "Select",
  },
  {
    description: "Put the sections into the order that tells your story.",
    id: "arrange",
    media: <Preview label="Sections moving into place" />,
    title: "Arrange",
  },
  {
    description: "Add your content and apply your brand.",
    id: "make",
    media: <Preview label="Content, colours and typography applied" />,
    title: "Make it yours",
  },
];

/** A placeholder product frame that keeps its size whatever the media is. */
function Preview({ label }: { label: string }) {
  return (
    <div
      aria-label={label}
      className="flex aspect-video w-full items-end rounded-lg border border-border bg-muted p-md text-sm text-muted-foreground"
      role="img"
    >
      {label}
    </div>
  );
}

const sixSteps: ScrollProcessStep[] = [
  "Choose a template",
  "Add your sections",
  "Arrange the story",
  "Write the copy",
  "Apply your brand",
  "Publish with confidence",
].map((title, index) => ({
  description: `Step copy for ${title.toLowerCase()}.`,
  id: `step-${index}`,
  title,
}));

const meta = {
  args: { label: "How to build a page", steps: pilot },
  component: ScrollProcess,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Effects/Scroll/Process/Scroll Process",
} satisfies Meta<typeof ScrollProcess>;

export default meta;
type Story = StoryObj<typeof meta>;

function Prose({ children }: { children: ReactNode }) {
  return <p className="mx-auto max-w-prose text-base text-muted-foreground">{children}</p>;
}

/** The homepage pilot with real page content above and below, so entry, pinning and release are visible. */
export const FullPage: Story = {
  render: (args) => (
    <div className="grid gap-xl px-lg py-xl">
      <Prose>Content before the process. Keep scrolling to see the steps pin and release.</Prose>
      <ScrollProcess {...args} />
      <Prose>
        Content after the process. The section releases and the page continues normally.
      </Prose>
    </div>
  ),
};

export const Sidebar: Story = {
  args: { variant: "sidebar" },
  parameters: { layout: "padded" },
};

export const Playable: Story = {
  args: { label: "How to build a page" },
  parameters: { layout: "fullscreen" },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    await userEvent.click(canvas.getByRole("button", { name: "Arrange" }));
    await expect(
      canvas.getByText("Put the sections into the order that tells your story."),
    ).toBeInTheDocument();
    await expect(canvas.getByRole("button", { name: "Arrange" })).toHaveAttribute(
      "aria-current",
      "step",
    );
  },
};

export const ContinuousOrbit: Story = {
  args: { variant: "continuous-orbit" },
};

export const TwoSteps: Story = { args: { steps: pilot.slice(0, 2) } };

export const SixSteps: Story = { args: { steps: sixSteps } };

export const LongText: Story = {
  args: {
    steps: pilot.map((step) => ({
      ...step,
      description: `${step.description} `.repeat(12),
      title: `${step.title} with a long heading that wraps onto a second line`,
    })),
  },
};

export const MissingMedia: Story = {
  args: {
    steps: pilot.map((step, index) => ({
      ...step,
      media:
        index === 1 ? (
          <div className="rounded-lg border border-dashed border-border p-md text-sm text-muted-foreground">
            Preview unavailable. The step text still explains the action.
          </div>
        ) : undefined,
    })),
  },
};

export const SingleStep: Story = { args: { steps: pilot.slice(0, 1) } };

export const Empty: Story = { args: { steps: [] } };

export const Reordered: Story = {
  args: {
    steps: [pilot[2], pilot[0], pilot[1]].filter((step): step is ScrollProcessStep =>
      Boolean(step),
    ),
  },
};

/** A preview inside its own scrolling box, the way a builder preview hosts the section. */
function NestedPreview({ label, steps }: { label: string; steps: ScrollProcessStep[] }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      className="relative h-[600px] overflow-y-auto rounded-lg border border-border bg-background p-lg text-foreground"
      ref={ref}
    >
      <Prose>Content above the nested process.</Prose>
      <ScrollProcess container={ref} label={label} steps={steps} />
      <Prose>Content below the nested process.</Prose>
    </div>
  );
}

export const NestedScrollRoot: Story = {
  render: () => <NestedPreview label="Nested process" steps={pilot} />,
};

/** Two previews on one page; each scrolls its own root and keeps its own selection. */
export const TwoNestedPreviews: Story = {
  render: () => (
    <div className="grid gap-lg">
      <NestedPreview label="First process" steps={pilot} />
      <NestedPreview label="Second process" steps={pilot.slice(0, 2)} />
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery stories={{ default: meta, Empty, MissingMedia, SingleStep, TwoSteps }} wide />
  ),
};
