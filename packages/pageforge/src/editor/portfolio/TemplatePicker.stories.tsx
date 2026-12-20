import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { applyPortfolioTemplate } from "@internal/config";
import { profile } from "@internal/types";

import { PortfolioLayoutEditor, TemplatePicker } from "./TemplatePicker";

function Example() {
  const [draft, setDraft] = useState(profile);
  return <TemplatePicker onChange={setDraft} profile={draft} />;
}
const meta = {
  component: Example,
  title: "PageForge/Portfolio/Template Picker",
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};

export const InLayoutEditor: StoryObj<typeof PortfolioLayoutEditor> = {
  args: { onChange: fn(), profile },
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Use consultant template" }));
    await expect(args.onChange).toHaveBeenCalledWith(
      applyPortfolioTemplate(args.profile, "consultant"),
    );
  },
  render: (args) => <PortfolioLayoutEditor {...args} />,
};
