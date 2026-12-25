import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, waitFor } from "storybook/test";

import { StudioRouteCompanion } from "./StudioRouteCompanion";

const meta = {
  args: { locale: "en" },
  component: StudioRouteCompanion,
  parameters: { layout: "fullscreen" },
  title: "App/Assistant/Studio Route Companion",
} satisfies Meta<typeof StudioRouteCompanion>;
export default meta;

export const Workspace: StoryObj<typeof meta> = {
  play: async ({ canvas }) => {
    const launcher = await canvas.findByRole("link", { name: "Open Studio assistant" });
    await expect(launcher).toHaveAttribute("href", "/studio/chat?from=%2F");
    await waitFor(() =>
      expect(canvas.getByRole("button", { name: "Open feature guide" })).toBeVisible(),
    );
  },
};
