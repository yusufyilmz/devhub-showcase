import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../../actions/button";
import { SectionFooter } from "./SectionFooter";

const meta = {
  args: {
    actions: <Button>Get in touch</Button>,
    supportingText: "Have something in mind? Let's make it useful.",
  },
  component: SectionFooter,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI/Sections/Core/Section Footer",
} satisfies Meta<typeof SectionFooter>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const InlineContent: Story = {
  args: {
    supportingText: (
      <>
        Have a project in mind? <strong>Let's talk.</strong>
      </>
    ),
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByText("Let's talk.")).toBeVisible();
  },
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      {(["inline", "stacked"] as const).map((layout) => (
        <section className="flex flex-col gap-xs" key={layout}>
          <span className="text-xs text-muted-foreground">{layout}</span>
          <SectionFooter {...args} layout={layout} />
        </section>
      ))}
    </div>
  ),
};

export const WithoutDivider: Story = {
  args: { showDivider: false },
};

export const WithLinks: Story = {
  args: {
    links: (
      <nav aria-label="Related pages" className="flex flex-wrap gap-lg text-sm text-foreground">
        <a href="#about">About</a>
        <a href="#projects">Projects</a>
        <a href="#writing">Writing</a>
      </nav>
    ),
  },
};
