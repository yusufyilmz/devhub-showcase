import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, userEvent, within } from "storybook/test";

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "./Accordion";

const items = (
  <>
    <AccordionItem value="settings">
      <AccordionTrigger>How do I update my settings?</AccordionTrigger>
      <AccordionContent>
        Open your preferences to change what appears in the workspace.
      </AccordionContent>
    </AccordionItem>
    <AccordionItem value="visibility">
      <AccordionTrigger>Who can see my page?</AccordionTrigger>
      <AccordionContent>Only published pages are public.</AccordionContent>
    </AccordionItem>
  </>
);

function Demo() {
  return (
    <div className="w-[364px] max-w-full">
      <Accordion collapsible type="single">
        {items}
      </Accordion>
    </div>
  );
}

const meta = {
  parameters: { layout: "padded" },
  render: () => <Demo />,
  tags: ["autodocs"],
  title: "UI v2/Overlays/Accordion",
} satisfies Meta<typeof Demo>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};

export const Multiple: Story = {
  render: () => (
    <div className="w-[364px] max-w-full">
      <Accordion type="multiple">{items}</Accordion>
    </div>
  ),
};

export const Interaction: Story = {
  play: async ({ canvasElement }) => {
    const canvas = within(canvasElement);
    const trigger = canvas.getByRole("button", { name: "How do I update my settings?" });
    await userEvent.click(trigger);
    await expect(trigger).toHaveAttribute("aria-expanded", "true");
    await expect(canvas.getByText(/Open your preferences/)).toBeVisible();
  },
};
