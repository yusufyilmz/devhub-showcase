import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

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
export const Narrow: Story = {
  args: { width: 360 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Timeline" }));
    await userEvent.type(canvas.getByRole("searchbox"), "no matches");
    await expect(canvas.getByRole("status")).toBeVisible();
    await expect(canvas.getByRole("region", { name: "Timeline section example" })).toBeVisible();
  },
};
export const Wide: Story = { args: { width: 1440 } };
