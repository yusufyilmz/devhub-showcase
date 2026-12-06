import { PortfolioStoryFrame } from "@fixtures/portfolio-story-frame";
import type { Meta, StoryObj } from "@storybook/react-vite";

import { LegalPage } from "./LegalPage";

const meta = {
  args: { policy: "privacy" },
  component: LegalPage,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame fullBleed>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "Apps/My Dev Studio/Views/Legal/Legal Page",
} satisfies Meta<typeof LegalPage>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Privacy: Story = {};
export const Terms: Story = { args: { policy: "terms" } };
export const TurkishPrivacy: Story = { args: { locale: "tr" } };
export const TurkishTerms: Story = { args: { locale: "tr", policy: "terms" } };
