import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { HomeProcessSection } from "./process";
import { featuresStyles } from "./styles";

function Example({ width = 1120 }: { width?: number }) {
  return (
    <div className={featuresStyles.element4} style={{ maxWidth: width, width: "100%" }}>
      <HomeProcessSection />
    </div>
  );
}
const meta = {
  component: Example,
  decorators: [
    (Story) => (
      <PortfolioStoryFrame>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  tags: ["autodocs"],
  title: "UI Old/Sections/Home Section/Process",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 360 } };
export const Wide: Story = { args: { width: 1440 } };
