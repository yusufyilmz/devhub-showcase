import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { createSection } from "@internal/pageforge/sections";

import { DesignBuilder } from "./DesignBuilder";
import { journalDesign } from "./DesignBuilder.fixtures.ts";

const meta = {
  args: { ...journalDesign, save: async (_base, revision) => ({ revision: revision + 1 }) },
  component: DesignBuilder,
  id: "studio-pageforge-design-builder",
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof DesignBuilder>;
export default meta;
type Story = StoryObj<typeof meta>;

export const BoundCollection: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Summer menu")).toBeVisible();
    await userEvent.click(canvas.getByText("Saturday lunch on the terrace"));
    await expect(await canvas.findByRole("textbox", { name: "Heading" })).toBeVisible();
    await expect(canvas.getByText("Saturday lunch on the terrace")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Done" }));
    await userEvent.click(canvas.getByRole("button", { name: "Phone" }));
    await expect(canvas.getByText("Summer menu")).toBeVisible();
  },
};

export const MissingCollection: Story = {
  args: { collections: [] },
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByText("Seasonal menu")).toBeVisible();
    await userEvent.click(canvas.getByText("Check back soon"));
    await expect(await canvas.findByRole("button", { name: "Done" })).toBeVisible();
    await expect(canvas.getByRole("heading", { level: 2, name: "Content blocks" })).toBeVisible();
    await expect(canvas.queryByText("Saturday lunch on the terrace")).toBeNull();
  },
};

const suggested = createSection("10000000-0000-4000-8000-000000000019");
suggested.document.header = { title: "Event options" };
suggested.document.content = [
  { body: "A seat at the table", id: "10000000-0000-4000-8000-000000000020", kind: "text" },
  {
    children: [
      {
        id: "10000000-0000-4000-8000-000000000022",
        item: { body: "For groups", title: "Private dining" },
        kind: "service",
      },
    ],
    id: "10000000-0000-4000-8000-000000000021",
    kind: "group",
    layout: "grid",
    smallScreens: "stack",
  },
];

export const ReviewedSection: Story = {
  args: {
    save: fn(async () => ({ revision: 3 })),
    sectionAssistant: {
      accept: fn(async () => ({ section: suggested })),
      propose: fn(async () => ({
        body: "A seat at the table",
        heading: "Event options",
        missingFacts: [],
        services: [{ body: "For groups", title: "Private dining" }],
        summary: "Add a new invitation.",
        ticket: "invitation",
      })),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await click("Add");
    await click("Draft a section with AI");
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the section" }),
      "Invite guests to private dining",
    );
    await click("Generate suggestion");
    await expect(await canvas.findByText("Review suggestion")).toBeVisible();
    await expect(args.sectionAssistant?.accept).not.toHaveBeenCalled();
    await click("Add section");
    await expect(await canvas.findByRole("textbox", { name: "Heading" })).toHaveValue(
      "Event options",
    );
    await click("Done");
    await expect(canvas.getByText("A seat at the table")).toBeVisible();
    await expect(canvas.getByText("Private dining")).toBeVisible();
    await click("Undo");
    await expect(canvas.queryByText("A seat at the table")).toBeNull();
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
    await expect(args.save).not.toHaveBeenCalled();
  },
};

const revised = createSection("10000000-0000-4000-8000-000000000003");
revised.document.header = { title: "From our kitchen" };

export const ReviewedHeading: Story = {
  args: {
    save: fn(async () => ({ revision: 3 })),
    sectionAssistant: {
      accept: fn(async () => ({ section: revised })),
      propose: fn(async () => ({
        body: "",
        heading: "From our kitchen",
        missingFacts: [],
        services: [],
        summary: "Give the news section a warmer title.",
        ticket: "new-heading",
      })),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await userEvent.click(canvas.getByText("Saturday lunch on the terrace"));
    await click("Suggest a heading with AI");
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the heading" }),
      "More inviting",
    );
    await click("Generate suggestion");
    await expect(await canvas.findByText("Review suggestion")).toBeVisible();
    await expect(canvas.getByRole("textbox", { name: "Heading" })).toHaveValue("News");
    await click("Apply changes");
    await expect(canvas.getByRole("textbox", { name: "Heading" })).toHaveValue("From our kitchen");
    await click("Done");
    await expect(canvas.getByText("Summer menu")).toBeVisible();
    await expect(args.save).not.toHaveBeenCalled();
    await click("Undo");
    await expect(canvas.getByText("News")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Undo" })).toBeDisabled();
  },
};
