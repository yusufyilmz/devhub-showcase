import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { Footer } from "./Footer";

const brand = (
  <div className="flex flex-col gap-xs">
    <span className="text-sm font-semibold text-foreground">Fictional Studio</span>
    <span className="text-sm text-muted-foreground">Research, identity and publishing.</span>
  </div>
);

const navigation = (
  <nav aria-label="Footer" className="flex flex-wrap gap-lg text-sm text-foreground">
    <a href="#about">About</a>
    <a href="#projects">Projects</a>
    <a href="#contact">Contact</a>
  </nav>
);

const settings = (
  <>
    <Button size="sm" variant="ghost">
      Light
    </Button>
    <Button size="sm" variant="ghost">
      English
    </Button>
  </>
);

const meta = {
  args: {
    brand,
    copyright: "© 2026 Fictional Studio",
    navigation,
    settings,
  },
  component: Footer,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Layout/Footer",
} satisfies Meta<typeof Footer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Mobile: Story = {
  args: { viewport: "mobile" },
  render: (args) => (
    <div className="w-full max-w-sm">
      <Footer {...args} />
    </div>
  ),
};

export const Variants: Story = {
  render: (args) => (
    <div className="flex w-full max-w-5xl flex-col gap-xl">
      <Footer {...args} viewport="desktop" />
      <div className="w-full max-w-sm">
        <Footer {...args} viewport="mobile" />
      </div>
    </div>
  ),
};
