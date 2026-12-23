import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { NotFound } from "./NotFound";

function Example({ onReturnHome, width = 560 }: { onReturnHome?: () => void; width?: number }) {
  return (
    <div style={{ maxWidth: width, padding: 24, width: "100%" }}>
      <NotFound
        description="This portfolio is not available."
        onReturnHome={onReturnHome}
        title="Page not found"
      />
    </div>
  );
}
const meta = {
  component: Example,
  tags: ["autodocs"],
  title: "UI/Feedback/Not Found",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Narrow: Story = { args: { width: 320 } };
export const Wide: Story = { args: { width: 960 } };
export const Callback: Story = {
  args: { onReturnHome: fn() },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Return to website" }));
    await expect(args.onReturnHome).toHaveBeenCalledOnce();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Callback, Default, default: meta, Narrow, Wide }} />,
};
