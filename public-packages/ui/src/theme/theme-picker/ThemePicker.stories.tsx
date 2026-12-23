import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import type { PortfolioTheme } from "../model/portfolio-themes";
import { ThemePicker } from "./ThemePicker";

const meta = {
  args: { description: "Choose a starting style for your preview.", title: "Portfolio themes" },
  component: ThemePicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mystudio?node-id=1336-6590",
    },
  },
  title: "UI/Theme/Theme Picker",
} satisfies Meta<typeof ThemePicker>;
export default meta;
type Story = StoryObj<typeof meta>;
function Demo() {
  const [value, setValue] = useState<PortfolioTheme>();
  return (
    <div className="max-w-[318px]">
      <ThemePicker allowInherited onValueChange={setValue} title="Portfolio themes" value={value} />
    </div>
  );
}
export const ThemeOptions: Story = {
  play: async ({ canvas, userEvent }) => {
    await expect(canvas.getByRole("group")).toHaveClass("shadow-sm");
    const inherited = canvas.getByRole("radio", { name: "Page default" });
    await expect(inherited).toBeChecked();
    await userEvent.tab();
    await expect(canvas.getByRole("radio", { name: "Page default" })).toHaveFocus();
    await userEvent.click(canvas.getByText("Studio"));
    await expect(canvas.getByRole("radio", { name: "Studio" })).toBeChecked();
  },
  render: () => <Demo />,
};

export const AllVariants: Story = {
  render: () => <StoryGallery stories={{ default: meta, ThemeOptions }} />,
};
