import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { LayoutGrid, Palette, Type } from "lucide-react";
import { expect, fn } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Steps, type StepsProps } from "./index";

const numbered = [
  { description: "Start with a template or a blank page.", id: "choose", title: "Choose a layout" },
  { description: "Pick the colors and type for your site.", id: "style", title: "Style the page" },
  { description: "Check the page on desktop and mobile.", id: "preview", title: "Preview" },
];
const icons = [
  { icon: <LayoutGrid size={16} />, id: "theme", title: "Theme" },
  { icon: <Palette size={16} />, id: "color", title: "Color" },
  { icon: <Type size={16} />, id: "font", title: "Font" },
];

function Navigator({ current = 0, onStepChange, ...props }: StepsProps) {
  const [selected, setSelected] = useState(current);
  return (
    <Steps
      {...props}
      current={selected}
      onStepChange={(index) => {
        setSelected(index);
        onStepChange?.(index);
      }}
    />
  );
}

const meta = {
  args: { "aria-label": "Page setup", current: 1, items: numbered },
  component: Steps,
  parameters: { layout: "padded" },
  title: "UI/Collections/Steps",
} satisfies Meta<typeof Steps>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const ReadOnlyContent: Story = {
  args: {
    items: [
      {
        content: (
          <div>
            <h3 className="font-semibold">Choose a layout</h3>
            <a className="underline" href="#templates">
              Browse templates
            </a>
          </div>
        ),
        id: "choose",
        title: "Choose a layout",
      },
      ...numbered.slice(1),
    ],
  },
};

export const WithIcons: Story = {
  args: {
    "aria-label": "Appearance",
    className: "max-w-48",
    current: 0,
    items: icons,
    onStepChange: fn(),
  },
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Color" }));
    await expect(args.onStepChange).toHaveBeenCalledWith(1);
    await userEvent.tab();
    await userEvent.keyboard("{Enter}");
    await expect(canvas.getByRole("button", { current: "step" })).toHaveAccessibleName("Font");
  },
  render: (args) => <Navigator {...args} />,
};

export const AllVariants: Story = {
  render: () => (
    <VariantGallery
      variants={[
        ["Numbered", <Steps current={1} items={numbered} key="numbered" />],
        ["Full height with icons", <Navigator className="min-h-64" items={icons} key="icons" />],
        ["Narrow sidebar", <Navigator className="w-20" items={icons} key="narrow" />],
      ]}
    />
  ),
};
