import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, waitFor, within } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { ChatNote } from "./ChatNote";

const meta = {
  args: { note: "You review every change before it is saved." },
  component: ChatNote,
  parameters: { layout: "centered" },
  tags: ["autodocs"],
  title: "UI/Chat/Chat Note",
} satisfies Meta<typeof ChatNote>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const WithDetails: Story = {
  args: {
    details: "Drafts stay private until you publish them. Sources are listed in the footer.",
  },
};

export const Interaction: Story = {
  args: {
    details: "Drafts stay private until you publish them.",
  },
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const button = canvas.getByRole("button", { name: "More about this assistant" });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await waitFor(() =>
      expect(canvas.getByText("Drafts stay private until you publish them.")).toBeVisible(),
    );
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ Default, default: meta, Interaction, WithDetails }} />,
};
