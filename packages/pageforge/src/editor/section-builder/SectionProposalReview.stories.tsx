import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { createSection } from "../../document/sections";
import { type SectionAssistant, SectionProposalReview } from "./SectionProposalReview";

const suggestion = {
  body: "Join us on the terrace.",
  heading: "Our table",
  missingFacts: ["Confirm seating capacity"],
  services: [{ body: "For groups", title: "Private dining" }],
  summary: "Introduce the dining room and available services.",
  ticket: "review",
};
const section = createSection("10000000-0000-4000-8000-000000000003");
section.document.header = { title: "Dining" };
const approved = createSection(section.id);
approved.document.header = { title: suggestion.heading };

const meta = {
  args: {
    assistant: {
      accept: fn<SectionAssistant["accept"]>(async () => ({ section: approved })),
      propose: fn<SectionAssistant["propose"]>(async () => suggestion),
    },
    onApply: fn(),
    revision: 1,
  },
  component: SectionProposalReview,
  parameters: { layout: "centered" },
} satisfies Meta<typeof SectionProposalReview>;
export default meta;
type Story = StoryObj<typeof meta>;

export const DiscardSection: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Draft a section with AI" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the section" }),
      "Introduce private dining",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Generate suggestion" }));
    await expect(await canvas.findByText("Confirm seating capacity")).toBeVisible();
    await expect(canvas.getByText("Private dining — For groups")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Discard" }));
    await expect(args.assistant.accept).not.toHaveBeenCalled();
    await expect(args.onApply).not.toHaveBeenCalled();
  },
};

export const ReviewHeading: Story = {
  args: {
    assistant: {
      ...meta.args.assistant,
      propose: fn<SectionAssistant["propose"]>(async () => ({
        ...suggestion,
        body: "",
        missingFacts: [],
        services: [],
        summary: "Make the heading more personal.",
      })),
    },
    section,
  },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Suggest a heading with AI" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the heading" }),
      "Warm and welcoming",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Generate suggestion" }));
    await expect(await canvas.findByText("Our table")).toBeVisible();
    await expect(canvas.getByText("Dining")).toBeVisible();
    await expect(canvas.getByRole("button", { name: "Apply changes" })).toBeEnabled();
  },
};

export const StaleSuggestion: Story = {
  args: {
    assistant: {
      ...meta.args.assistant,
      accept: fn<SectionAssistant["accept"]>(async () => ({ error: "changed" })),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Draft a section with AI" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "Describe the section" }),
      "Private dining",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Generate suggestion" }));
    await userEvent.click(await canvas.findByRole("button", { name: "Add section" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("The draft changed");
    await expect(args.onApply).not.toHaveBeenCalled();
  },
};
