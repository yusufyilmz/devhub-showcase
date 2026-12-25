import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { ScrollDemo } from "../../__mocks__/Scroll.fixtures";
import { StoryGallery } from "../../__mocks__/StoryGallery";
import { Unveil } from "./Unveil";

const panel = "rounded-xl border border-border bg-card p-xl text-card-foreground shadow-md";

const meta = {
  args: { children: <div className={panel}>Selected work</div> },
  component: Unveil,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Effects/Scroll/Unveil",
} satisfies Meta<typeof Unveil>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Selected work").parentElement).toHaveAttribute(
      "data-reveal",
      "sweep",
    );
  },
};

export const Rise: Story = { args: { variant: "rise" } };

export const Staggered: Story = {
  render: (args) => (
    <div className="grid gap-md">
      {["Research", "Design", "Delivery"].map((step, index) => (
        <Unveil {...args} index={index} key={step}>
          <div className={panel}>{step}</div>
        </Unveil>
      ))}
    </div>
  ),
};

/** Items below the fold wait until they are scrolled to. */
export const InAScrollingBox: Story = {
  render: (args) => (
    <ScrollDemo>
      <div className="grid gap-xl p-xl">
        {["Research", "Design", "Build", "Test", "Ship", "Learn"].map((step) => (
          <Unveil {...args} key={step}>
            <div className={`${panel} h-32`}>{step}</div>
          </Unveil>
        ))}
      </div>
    </ScrollDemo>
  ),
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Rise, Staggered }} />,
};
