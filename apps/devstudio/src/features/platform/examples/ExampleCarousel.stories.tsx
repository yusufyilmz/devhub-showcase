import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { ExampleCarousel } from "./ExampleCarousel";

const meta = { component: ExampleCarousel } satisfies Meta<typeof ExampleCarousel>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Gallery: Story = {};
export const OpenPreview: Story = {
  play: async ({ canvas, canvasElement, userEvent }) => {
    const [first] = canvas.getAllByRole("link");
    if (!first) throw new Error("Missing portfolio examples");
    await userEvent.click(first);
    await waitFor(
      () =>
        expect(canvasElement.ownerDocument.querySelector(".example-preview-viewport")).toBeTruthy(),
      { timeout: 10000 },
    );
  },
};
