import type { Meta, StoryObj } from "@storybook/react-vite";

import { Brand } from "./Brand";

const meta = { args: { href: "#home" }, component: Brand } satisfies Meta<typeof Brand>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Platform: Story = {};
export const Mark: Story = { args: { kind: "mark", label: "Home" } };
export const Portfolio: Story = { args: { initials: "AQ.", kind: "portfolio" } };
