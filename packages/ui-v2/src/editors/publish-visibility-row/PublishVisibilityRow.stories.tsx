import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { PublishVisibilityRow } from "./PublishVisibilityRow";

const meta = {
  args: {
    inMenu: true,
    isPublic: true,
    onInMenuChange: fn(),
    onPublicChange: fn(),
    pageTitle: "Services",
  },
  component: PublishVisibilityRow,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=863-17203",
    },
  },
  title: "UI V2/Editors/Publish Visibility Row",
} satisfies Meta<typeof PublishVisibilityRow>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Public: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("switch", { name: "In menu: Services" }));
    await expect(args.onInMenuChange).toHaveBeenCalledWith(false);
    await expect(args.onPublicChange).not.toHaveBeenCalled();
  },
};
export const Unlisted: Story = { args: { inMenu: false } };
export const Private: Story = { args: { inMenu: false, isPublic: false } };
export const Changed: Story = { args: { changed: true } };
export const Compact: Story = {
  render: (args) => (
    <div className="grid max-w-[343px] gap-sm">
      <PublishVisibilityRow {...args} layout="compact" pageTitle="Home" />
      <PublishVisibilityRow {...args} {...Unlisted.args} layout="compact" pageTitle="About" />
      <PublishVisibilityRow {...args} {...Private.args} layout="compact" pageTitle="Draft" />
      <PublishVisibilityRow {...args} {...Changed.args} layout="compact" pageTitle="Services" />
    </div>
  ),
};
