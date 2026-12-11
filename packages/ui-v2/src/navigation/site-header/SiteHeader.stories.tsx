import type { Meta, StoryObj } from "@storybook/react-vite";

import { IconButton } from "../../actions/icon-button";
import { SiteHeader } from "./SiteHeader";

const meta = {
  args: {
    actions: (
      <IconButton aria-label="Switch theme" variant="ghost">
        ◐
      </IconButton>
    ),
    leading: (
      <IconButton aria-label="Toggle sidebar" variant="ghost">
        ≡
      </IconButton>
    ),
    title: "Documents",
    viewport: "desktop",
  },
  component: SiteHeader,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI V2/Navigation/Site Header",
} satisfies Meta<typeof SiteHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Desktop: Story = {};

export const Mobile: Story = { args: { viewport: "mobile" } };
