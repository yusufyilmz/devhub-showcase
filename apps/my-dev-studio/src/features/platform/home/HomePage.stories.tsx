import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "@shared/ui_old/storybook";

import { HomePage } from "@/features/platform/home/HomePage";

const meta = {
  args: {
    action: { href: "/login", label: "Create your portfolio", signedIn: false },
    createHref: "/studio/sites/new",
  },
  component: HomePage,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "Apps/My Dev Studio/Views/Home/Home Page",
} satisfies Meta<typeof HomePage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visitor: Story = {};
export const PageForgeUnavailable: Story = { args: { createHref: undefined } };
export const Turkish: Story = { args: { locale: "tr" } };
export const SignedIn: Story = {
  args: {
    action: { href: "/studio", label: "Open your studio", signedIn: true },
    saveLocaleAction: async () => ({ saved: true }),
  },
};
