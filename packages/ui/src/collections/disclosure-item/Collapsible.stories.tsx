import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "./Collapsible";

const meta = {
  args: {
    defaultOpen: false,
  },
  component: Collapsible,
  decorators: [
    (Story, context) =>
      context.parameters.variantGallery ? (
        <Story />
      ) : (
        <div className="mx-auto w-full max-w-60">
          <Story />
        </div>
      ),
  ],
  parameters: { layout: "padded" },
  render: (args) => (
    <Collapsible {...args}>
      <CollapsibleTrigger>Advanced settings</CollapsibleTrigger>
      <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
    </Collapsible>
  ),
  tags: ["autodocs"],
  title: "UI/Collections/Disclosure Item/Collapsible",
} satisfies Meta<typeof Collapsible>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Open: Story = {
  args: { defaultOpen: true },
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "Advanced settings" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText("Manage additional page settings.")).toBeVisible();
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded", variantGallery: true },
  render: () => (
    <VariantGallery
      variants={(
        [
          ["Closed", false, false],
          ["Open", true, false],
          ["Disabled", false, true],
        ] as const
      ).map(([label, defaultOpen, disabled]) => [
        label,
        <Collapsible defaultOpen={defaultOpen} disabled={disabled} key={label}>
          <CollapsibleTrigger>{`Advanced settings · ${label}`}</CollapsibleTrigger>
          <CollapsibleContent>Manage additional page settings.</CollapsibleContent>
        </Collapsible>,
      ])}
    />
  ),
};
