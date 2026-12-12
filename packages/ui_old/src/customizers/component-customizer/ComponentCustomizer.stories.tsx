import type { Meta, StoryObj } from "@storybook/react-vite";

import { Button } from "../../actions/button";
import { ComponentCustomizer } from "../customizers";

const meta = {
  args: {
    children: <Button>Preview action</Button>,
    componentDescription: "Inspect the shared action button.",
    componentName: "Button",
  },
  component: ComponentCustomizer,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI Old/Customizers/Component Customizer",
} satisfies Meta<typeof ComponentCustomizer>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const PreviewOnly: Story = { args: { showCode: false, showProps: false, showTheme: false } };
export const WithProps: Story = { args: { propsConfig: { disabled: false, variant: "outline" } } };
