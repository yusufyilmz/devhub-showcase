import type { Meta, StoryObj } from "@storybook/react-vite";

import { BuilderHeader } from "./BuilderHeader";

const meta = {
  args: {
    pageTitle: "Page Title",
  },
  component: BuilderHeader,
  parameters: { layout: "centered" },
} satisfies Meta<typeof BuilderHeader>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  args: {
    advanced: false,
    busy: false,
    children: <div className="h-20 w-80 rounded-lg bg-gray-100" />,
    editing: false,
    finish: () => {},
    simple: false,
    simpleView: () => {},
    siteHref: "/",
    step: () => {},
    steps: { future: [], past: [] },
    unfinished: false,
  },
};
