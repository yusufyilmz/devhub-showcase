import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { CompanionSettings } from "./CompanionSettings";

const meta = { component: CompanionSettings } satisfies Meta<typeof CompanionSettings>;
export default meta;
export const Visibility: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("status")).toHaveTextContent("60 px");
    await userEvent.click(canvas.getByRole("button", { name: "Hide companion" }));
    await userEvent.click(canvas.getByRole("button", { name: "Show companion" }));
    await expect(canvas.getByRole("button", { name: "Hide companion" })).toBeVisible();
    await expect(canvas.getByRole("status")).toHaveTextContent("60 px");
  },
};

export const AllVariants: StoryObj<typeof meta> = {
  render: () => <StoryGallery stories={{ default: meta, Visibility }} />,
};
