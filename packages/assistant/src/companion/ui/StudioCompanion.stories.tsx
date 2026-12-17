import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StudioCompanion } from "./StudioCompanion";

const meta = {
  args: { autoTips: false },
  component: StudioCompanion,
  parameters: { layout: "fullscreen" },
} satisfies Meta<typeof StudioCompanion>;
export default meta;

export const Guest: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    const launcher = canvas.getByRole("link", { name: "Open Studio assistant" });
    await expect(launcher).toHaveAttribute("href", "/?chat=preview");
    await expect(launcher).toHaveStyle({ height: "60px", width: "60px" });
  },
};
