import type { Meta, StoryObj } from "@storybook/react-vite";

import { PortfolioStoryFrame } from "../../storybook/portfolio-story-frame";
import { LibraryPicker } from "./library-picker";

function Example({ width = 1120 }: { width?: number }) {
  return (
    <div style={{ maxWidth: width, width: "100%" }}>
      <LibraryPicker
        items={[
          {
            content: <p>Design and development.</p>,
            description: "What you offer",
            id: "first",
            title: "Services",
          },
          {
            content: <p>Your next chapter.</p>,
            description: "Your journey",
            id: "second",
            title: "Timeline",
          },
        ]}
      />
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
  title: "UI Old/Sections/Live Section Preview/Library Picker",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 360 } };
export const Wide: Story = { args: { width: 1440 } };
