import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Button } from "../../actions/button";
import { PaperBurst } from "./PaperBurst";

function Publish({ count }: { count?: number }) {
  const [burst, setBurst] = useState(0);
  return (
    <div className="relative grid h-72 w-80 place-items-center rounded-xl border border-border bg-card text-card-foreground">
      <div className="grid justify-items-center gap-md">
        <Button onClick={() => setBurst((value) => value + 1)}>Publish</Button>
        <p role="status">{burst ? "Published." : "Not published yet."}</p>
      </div>
      <PaperBurst burst={burst} count={count} />
    </div>
  );
}

const meta = {
  args: { burst: 0 },
  component: PaperBurst,
  render: ({ count }) => <Publish count={count} />,
  tags: ["autodocs"],
  title: "UI/Effects/Celebration/Paper Burst",
} satisfies Meta<typeof PaperBurst>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Publish" }));
    await expect(canvas.getByRole("status")).toHaveTextContent("Published.");
  },
};

export const Shower: Story = { args: { count: 220 } };

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Shower }} />,
};
