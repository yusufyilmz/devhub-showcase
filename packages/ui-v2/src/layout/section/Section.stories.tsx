import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { Section } from "./Section";

const meta = {
  args: {
    children: (
      <p className="m-0 text-base text-foreground">
        Fictional case studies in research, identity and publishing.
      </p>
    ),
    layout: "contained",
  },
  component: Section,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI v2/Layout/Section",
} satisfies Meta<typeof Section>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Variants: Story = {
  render: () => (
    <div className="flex flex-col gap-lg bg-muted">
      {(["contained", "compact", "reading", "bleed"] as const).map((layout) => (
        <Section className="bg-background" key={layout} layout={layout}>
          <p className="m-0 text-sm text-muted-foreground">Layout: {layout}</p>
        </Section>
      ))}
    </div>
  ),
};

export const WithHeaderAndFooter: Story = {
  args: {
    "aria-labelledby": "selected-work-heading",
    footer: (
      <footer className="flex flex-wrap items-center justify-between gap-lg border-t border-border pt-lg">
        <p className="m-0 text-sm text-muted-foreground">Have something in mind?</p>
        <Button variant="outline">Get in touch</Button>
      </footer>
    ),
    header: (
      <div className="flex flex-col gap-s">
        <h2 className="m-0 text-section font-semibold" id="selected-work-heading">
          Selected work
        </h2>
        <p className="m-0 text-muted-foreground">Projects that made things clearer.</p>
      </div>
    ),
  },
};
