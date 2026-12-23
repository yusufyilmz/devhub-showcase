import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { PortfolioPasswordGate } from "./PortfolioPasswordGate";

const meta = {
  args: {
    successPath: "/sample-portfolio",
    unlock: fn(async () => ({ error: "Could not unlock this portfolio.", ok: false as const })),
  },
  component: PortfolioPasswordGate,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Forms/Portfolio Password Gate",
} satisfies Meta<typeof PortfolioPasswordGate>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Locked: Story = {};

export const IncorrectPassword: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByLabelText(/Portfolio password/), "incorrect-password");
    await userEvent.click(canvas.getByRole("button", { name: "Unlock portfolio" }));
    await expect(args.unlock).toHaveBeenCalledWith("incorrect-password");
    await expect(await canvas.findByRole("alert")).toHaveTextContent(
      "Could not unlock this portfolio.",
    );
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ default: meta, IncorrectPassword, Locked }} wide />,
};
