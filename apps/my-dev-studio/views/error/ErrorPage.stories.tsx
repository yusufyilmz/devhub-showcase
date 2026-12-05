import type { Meta, StoryObj } from "@storybook/react-vite";

import { ErrorPage } from "@/views/error/ErrorPage";

const meta = {
  component: ErrorPage,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "Apps/My Dev Studio/Views/Error/Error Page",
} satisfies Meta<typeof ErrorPage>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const Narrow: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-sm">
        <Story />
      </div>
    ),
  ],
};
export const InPageShell: Story = {
  decorators: [
    (Story) => (
      <main aria-label="Page recovery">
        <Story />
      </main>
    ),
  ],
};
