import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { AIComposer, AISuggestionCard } from "./AIComposer";

const contexts = ["Studio", "Your site"];

function Example({
  initialValue = "",
  state = "idle",
}: {
  initialValue?: string;
  state?: "idle" | "typing" | "generating" | "error";
}) {
  const [value, setValue] = useState(initialValue);
  const [context, setContext] = useState("Studio");
  return (
    <div className="w-[760px]">
      <AIComposer
        contexts={contexts}
        onContextChange={setContext}
        onValueChange={setValue}
        selectedContext={context}
        state={state}
        value={value}
      />
    </div>
  );
}

const meta = {
  args: {},
  component: Example,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Editors/AI Composer",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Idle: Story = {};
export const Typing: Story = {
  args: { initialValue: "Polish the hero copy for my portfolio", state: "typing" },
};
export const Generating: Story = {
  args: { initialValue: "Polish the hero copy for my portfolio", state: "generating" },
};
export const ErrorState: Story = {
  args: { initialValue: "Polish the hero copy for my portfolio", state: "error" },
};

export const Suggestion: StoryObj<typeof AISuggestionCard> = {
  args: { description: "Find the right words", title: "Refine my summary" },
  render: (args) => <AISuggestionCard {...args} />,
};
