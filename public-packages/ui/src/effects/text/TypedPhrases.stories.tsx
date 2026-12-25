import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { TypedPhrases } from "./TypedPhrases";

const meta = {
  args: {
    className: "text-3xl font-semibold",
    phrases: ["Design systems", "Product pages", "Developer portfolios"],
  },
  component: TypedPhrases,
  tags: ["autodocs"],
  title: "UI/Effects/Text/Typed Phrases",
} satisfies Meta<typeof TypedPhrases>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(
      canvas.getByText("Design systems, Product pages, Developer portfolios"),
    ).toBeInTheDocument();
  },
};

function Pausable(args: Story["args"]) {
  const [paused, setPaused] = useState(false);
  return (
    <div className="grid justify-items-center gap-md">
      <TypedPhrases {...meta.args} {...args} loop paused={paused} />
      <Button onClick={() => setPaused((value) => !value)} size="sm" variant="outline">
        {paused ? "Play" : "Pause"}
      </Button>
    </div>
  );
}

/** A loop needs a control to stop it. */
export const Looping: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Pause" }));
    await expect(canvas.getByRole("button", { name: "Play" })).toBeVisible();
  },
  render: (args) => <Pausable {...args} />,
};

export const Paused: Story = { args: { paused: true } };

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Looping, Paused }} />,
};
