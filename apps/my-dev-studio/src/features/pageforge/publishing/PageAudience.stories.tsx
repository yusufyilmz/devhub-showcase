import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PageAudience } from "./PageAudience";

const meta = {
  args: {
    audience: "private",
    home: false,
    inMenu: true,
    livePath: "/olive-kitchen/about",
    liveTitle: "About",
    locale: "en",
    nextPath: "/olive-kitchen/about",
    pageId: "about",
    save: fn(async () => {}),
    siteId: "olive-kitchen",
    title: "About",
    token: "1".repeat(32),
  },
  component: PageAudience,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=463-6738",
    },
  },
} satisfies Meta<typeof PageAudience>;
export default meta;
type Story = StoryObj<typeof meta>;
export const PrivateAfterRelease: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const save = canvas.getByRole("button", { name: "Save visibility change" });
    await expect(save).toBeDisabled();
    await userEvent.click(canvas.getByRole("button", { name: "Public · Visible to visitors" }));
    await expect(canvas.getByText("After publishing · Public")).toBeVisible();
    await userEvent.click(save);
    await expect(args.save).toHaveBeenCalledTimes(1);
  },
};
export const PublicWithoutMenu: Story = { args: { audience: "public", inMenu: false } };
export const PrivateHomepage: Story = {
  args: { home: true, livePath: undefined, liveTitle: undefined, title: "Home" },
};
export const StaleReview: Story = { args: { result: "stale" } };
export const Saved: Story = { args: { result: "saved" } };
export const TranslationWithPrivateSource: Story = {
  args: { audience: "public", locale: "tr", sourceUnavailable: true },
};
