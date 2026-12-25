import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../__mocks__/StoryGallery";
import { ResponsivePortfolioPreview } from "./ResponsivePortfolioPreview";

const meta = {
  args: {
    children: (
      <main>
        <h1>A private draft</h1>
        <p>Resize this preview without saving.</p>
      </main>
    ),
  },
  component: ResponsivePortfolioPreview,
  tags: ["autodocs"],
  title: "UI/Editors/Preview/Responsive Portfolio Preview",
} satisfies Meta<typeof ResponsivePortfolioPreview>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Dark: Story = {
  args: { appearance: { accent: "violet", defaultTheme: "dark", theme: "studio" } },
};
export const Empty: Story = { args: { children: null } };

export const ArrangeSections: Story = {
  args: {
    arrange: { active: true, onToggle: fn() },
    initiallyOpen: true,
  },
  play: async (context: Parameters<NonNullable<Story["play"]>>[0]) => {
    const { args, canvas, userEvent } = context;
    const tablet = canvas.getByRole("button", { name: "Tablet · 768px" });
    await userEvent.click(tablet);
    await expect(tablet).toHaveAttribute("aria-pressed", "true");
    await expect(canvas.getByTitle("Private draft preview")).toHaveStyle({ width: "768px" });
    const arrange = canvas.getByRole("button", { name: "Arrange sections" });
    await expect(arrange).toHaveAttribute("aria-pressed", "true");
    await userEvent.click(arrange);
    await expect(args.arrange?.onToggle).toHaveBeenCalledOnce();
  },
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ ArrangeSections, Dark, Default, default: meta, Empty }} />,
};
