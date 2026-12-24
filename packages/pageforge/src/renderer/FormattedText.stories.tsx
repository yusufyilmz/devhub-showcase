import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { FormattedText } from "./FormattedText";

const meta = {
  args: {
    body: "# Open studio\n\n- **Print lab** at 10 am\n- *Gallery walk* at noon\n\n> Bring a sketchbook.\n\n[Visit](https://example.test/visit)",
  },
  component: FormattedText,
  title: "PageForge/Preview/Formatted Text",
} satisfies Meta<typeof FormattedText>;
export default meta;
type Story = StoryObj<typeof meta>;
export const StudioHours: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { level: 3, name: "Open studio" })).toBeVisible();
    await expect(canvas.getAllByRole("listitem")).toHaveLength(2);
    await expect(canvas.getByRole("link", { name: "Visit" })).toHaveAttribute(
      "href",
      "https://example.test/visit",
    );
  },
};
export const UnsupportedContent: Story = {
  args: {
    body: '<iframe src="https://example.test"></iframe>\n\n![Workshop](https://example.test/photo.jpg) by [Studio](http://example.test)',
  },
  play: async ({ canvas, canvasElement }) => {
    await expect(canvas.queryByRole("img")).toBeNull();
    await expect(canvas.queryByRole("link")).toBeNull();
    await expect(canvasElement.querySelector("iframe")).toBeNull();
    await expect(canvas.getByText("Workshop by Studio")).toBeVisible();
  },
};
