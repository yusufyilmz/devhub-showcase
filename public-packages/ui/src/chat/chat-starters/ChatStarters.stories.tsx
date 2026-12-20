import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { type ChatStarterOption, ChatStarters } from "./ChatStarters";

const studioStarters: readonly ChatStarterOption[] = [
  {
    detail: "Find the right words.",
    icon: "pen",
    prompt: "Help me refine my summary.",
    title: "Refine my summary",
  },
  {
    detail: "Make the work shine.",
    icon: "lines",
    prompt: "Polish the copy on my project pages.",
    title: "Polish project copy",
  },
  {
    detail: "Bring it all together.",
    icon: "layout",
    prompt: "Help me organize my portfolio.",
    title: "Organize my portfolio",
  },
];

const portfolioQuestions: readonly ChatStarterOption[] = [
  {
    detail: "See the featured work.",
    icon: "layout",
    prompt: "Show me the featured projects.",
    title: "Featured projects",
  },
  {
    detail: "Roles and highlights.",
    icon: "lines",
    prompt: "What is the work experience?",
    title: "Experience",
  },
  {
    detail: "Tools and strengths.",
    icon: "pen",
    prompt: "What skills do you have?",
    title: "Skills",
  },
];

const meta = {
  args: { context: "studio", layout: "stacked", onPick: fn(), starters: studioStarters },
  argTypes: {
    context: { control: "inline-radio", options: ["studio", "portfolio"] },
    layout: { control: "inline-radio", options: ["stacked", "row"] },
  },
  component: ChatStarters,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Starters",
} satisfies Meta<typeof ChatStarters>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const starter = canvas.getByRole("button", { name: /Polish project copy/ });
    await expect(starter).toHaveAttribute("data-material", "glass");
    await userEvent.click(starter);
    await expect(args.onPick).toHaveBeenCalledWith("Polish the copy on my project pages.");
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex flex-col gap-10">
      <ChatStarters {...args} context="studio" starters={studioStarters} />
      <ChatStarters {...args} context="portfolio" starters={portfolioQuestions} />
    </div>
  ),
};

export const Row: Story = {
  args: { layout: "row" },
  decorators: [
    (Story) => (
      <div className="w-80">
        <Story />
      </div>
    ),
  ],
};

export const Questions: Story = {
  args: { context: "portfolio", starters: portfolioQuestions },
};

export const Selected: Story = {
  args: { value: "Help me refine my summary." },
};
