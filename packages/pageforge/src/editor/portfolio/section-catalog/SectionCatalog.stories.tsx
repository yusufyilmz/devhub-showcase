import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { SectionCatalog } from "./SectionCatalog";

const meta = {
  component: SectionCatalog,
  tags: ["autodocs"],
  title: "PageForge/Portfolio/Section Catalog",
} satisfies Meta<typeof SectionCatalog>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Browse: Story = {
  play: async ({ canvas, userEvent }) => {
    const search = canvas.getByRole("searchbox", { name: "Find a section" });
    await userEvent.type(search, "FAQ");
    const trigger = canvas.getByRole("button", { name: "FAQ" });
    await userEvent.click(trigger);
    await expect(canvas.getByRole("region", { name: "FAQ section example" })).toBeVisible();
    await userEvent.click(canvas.getByText("How long does a project take?"));
    await expect(
      canvas.getByText("A focused design sprint usually takes two weeks."),
    ).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Close preview" }));
    await expect(trigger).toHaveFocus();
  },
};
export const Add: Story = {
  args: { addAction: { onAdd: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox"), "FAQ");
    await userEvent.click(canvas.getByRole("button", { name: "FAQ" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add to portfolio" }));
    await expect(args.addAction?.onAdd).toHaveBeenCalledWith("faq", undefined);
  },
};
export const AtLimit: Story = {
  args: { addAction: { disabled: true, onAdd: fn() } },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox"), "YouTube");
    await userEvent.click(canvas.getByRole("button", { name: "YouTube" }));
    await expect(canvas.getByRole("button", { name: "Add to portfolio" })).toBeDisabled();
    await expect(canvas.getByRole("button", { name: /Load YouTube video/ })).toBeDisabled();
    await expect(args.addAction?.onAdd).not.toHaveBeenCalled();
  },
};
