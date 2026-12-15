import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, within } from "storybook/test";

import { SectionCatalog } from "./builder/SectionCatalog";

function Example({ width = 1120 }: { width?: number }) {
  return (
    <main className="mx-auto grid min-w-0 gap-md p-sm" style={{ maxWidth: width }}>
      <h1 className="text-xl font-semibold">Section catalog</h1>
      <SectionCatalog />
    </main>
  );
}

const meta = {
  component: Example,
  // Keep the original shared story links as the implementation moves to PageForge.
  id: "ui-sections-live-section-preview-section-catalog",
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "PageForge/Trials/Section Catalog",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    const preview = canvas.getByRole("region", { name: "Services preview" });
    await expect(within(preview).getByText("Private dining")).toBeVisible();
    await expect(canvas.getByRole("radio", { name: "Grid" })).toBeChecked();
  },
};

export const Narrow: Story = {
  args: { width: 360 },
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Gallery" }));
    const preview = canvas.getByRole("region", { name: "Gallery preview" });
    await expect(within(preview).getByText("At our table")).toBeVisible();
    await userEvent.type(canvas.getByRole("searchbox"), "missing");
    await expect(canvas.getByRole("status")).toHaveTextContent("No matches");
    await expect(preview).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Clear filter" }));
    await expect(canvas.getByRole("button", { name: "Gallery" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
  },
};

export const Wide: Story = { args: { width: 1440 } };
