import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, within } from "storybook/test";

import { createSection } from "../../document/sections";
import type { SectionAssistant } from "../section-builder/SectionProposalReview";
import { SimpleAskAi, SimpleAskAiText } from "./SimpleAskAi";

const section = createSection("10000000-0000-4000-8000-000000000031");
section.document.header = { title: "Dining" };
section.document.footer = { supportingText: "An unsaved note" };

const suggestion = (heading: string) => ({
  body: "",
  heading,
  missingFacts: ["Confirm seating capacity"],
  services: [],
  summary: "A warmer heading that names the room.",
  ticket: `ticket-${heading}`,
});

const meta = {
  args: {
    assistant: {
      // The server returns the accepted section. Its heading is the one named by the ticket.
      accept: fn<SectionAssistant["accept"]>(async (ticket) => {
        const accepted = createSection(section.id);
        accepted.document.header = { title: ticket.replace("ticket-", "") };
        return { section: accepted };
      }),
      propose: fn<SectionAssistant["propose"]>(async () => suggestion("Our table")),
    },
    onApply: fn(),
    revision: 1,
    section,
  },
  component: SimpleAskAi,
  parameters: { layout: "centered" },
  // Keeps the applied section in place, as the editor does, so Undo can be shown.
  render: function Render(args) {
    const [current, setCurrent] = useState(args.section);
    return (
      <SimpleAskAi
        {...args}
        onApply={(next) => {
          args.onApply(next);
          setCurrent(next);
        }}
        section={current}
      />
    );
  },
} satisfies Meta<typeof SimpleAskAi>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Closed: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Ask AI about this heading" })).toBeVisible();
  },
};

export const ThreeVersions: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask AI about this heading" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What should this heading say?" }),
      "Make it warmer",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Three versions" }));
    await expect(await canvas.findAllByText("Suggested")).toHaveLength(3);
    await expect(canvas.getAllByText("Now")).toHaveLength(3);
    await expect(args.assistant.propose).toHaveBeenCalledTimes(3);
    await userEvent.click(
      (await canvas.findAllByRole("button", { name: "Use this" }))[0] as HTMLElement,
    );
    await expect(args.onApply).toHaveBeenCalledTimes(1);
    await expect(args.assistant.accept).toHaveBeenCalledWith("ticket-Our table");
  },
};

export const DismissVersions: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask AI about this heading" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What should this heading say?" }),
      "Shorter",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Three versions" }));
    await canvas.findAllByRole("button", { name: "Use this" });
    await userEvent.click(canvas.getByRole("button", { name: "Dismiss" }));
    await expect(canvas.getByText("Suggestions dismissed. Your draft is unchanged.")).toBeVisible();
    await expect(args.onApply).not.toHaveBeenCalled();
    await expect(args.assistant.accept).not.toHaveBeenCalled();
  },
};

export const StaleDraft: Story = {
  args: {
    assistant: {
      accept: fn<SectionAssistant["accept"]>(async () => ({ error: "changed" as const })),
      propose: fn<SectionAssistant["propose"]>(async () => ({ error: "changed" as const })),
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask AI about this heading" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What should this heading say?" }),
      "Warmer",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Three versions" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "The page changed while you were reviewing. Suggestions were cleared.",
    );
    await expect(args.onApply).not.toHaveBeenCalled();
  },
};

export const UndoAfterUse: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask AI about this heading" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What should this heading say?" }),
      "Warmer",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Three versions" }));
    await userEvent.click(
      (await canvas.findAllByRole("button", { name: "Use this" }))[0] as HTMLElement,
    );
    await expect(args.onApply).toHaveBeenCalledTimes(1);
    await expect(canvas.getByText("Applied to the draft. Undo is available once.")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Undo" }));
    await expect(args.onApply).toHaveBeenLastCalledWith(section);
  },
};

export const Intro: Story = {
  args: {
    assistant: {
      accept: fn<SectionAssistant["accept"]>(async () => {
        const accepted = createSection(section.id);
        accepted.document.header = { description: "Open late", title: "Dining" };
        return { section: accepted };
      }),
      propose: fn<SectionAssistant["propose"]>(async () => ({
        ...suggestion("Dining"),
        body: "Open late",
      })),
    },
    field: "description",
    section: {
      ...section,
      document: { ...section.document, header: { description: "Open daily", title: "Dining" } },
    },
  },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Ask AI about this intro" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What should this intro say?" }),
      "Shorter",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Three versions" }));
    await expect(await canvas.findAllByText("Open late")).toHaveLength(3);
    await expect(canvas.getAllByText("Open daily")).toHaveLength(3);
    await userEvent.click(
      (await canvas.findAllByRole("button", { name: "Use this" }))[0] as HTMLElement,
    );
    await userEvent.click(await canvas.findByRole("button", { name: "Undo" }));
    await expect(args.onApply).toHaveBeenLastCalledWith(args.section);
  },
};

const blockId = "10000000-0000-4000-8000-000000000032";
const withCard = createSection(section.id);
withCard.document.header = { title: "Dining" };
withCard.document.content = [
  {
    body: "Fresh plates, made every morning from what the market has.",
    description: "Weekdays from noon",
    id: blockId,
    kind: "card",
    title: "Lunch",
  },
];

export const BlockText: Story = {
  args: {
    assistant: {
      accept: fn<SectionAssistant["accept"]>(async () => ({ error: "changed" as const })),
      propose: fn<SectionAssistant["propose"]>(async () => ({
        ...suggestion("Dining"),
        body: "Lunch, cooked from the morning market.",
      })),
    },
    section: withCard,
  },
  play: async ({ args, canvas, canvasElement, userEvent }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Text to improve" }));
    await userEvent.click(
      await within(canvasElement.ownerDocument.body).findByRole("option", {
        name: /^Description: Fresh plates/,
      }),
    );
    await userEvent.click(await canvas.findByRole("button", { name: "Ask AI about this text" }));
    await userEvent.type(
      canvas.getByRole("textbox", { name: "What should this text say?" }),
      "Warmer",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Three versions" }));
    await expect(await canvas.findAllByText("Suggested")).toHaveLength(3);
    await expect(args.assistant.propose).toHaveBeenCalledWith(
      expect.objectContaining({
        selected: expect.objectContaining({
          text: expect.objectContaining({ blockId, name: "body" }),
        }),
      }),
    );
  },
  render: (args) => <SimpleAskAiText {...args} />,
};
