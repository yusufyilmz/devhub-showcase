import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, mocked, waitFor, within } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { schedule } from "./planning.examples";
import { Reminders } from "./Reminders";

const meta = {
  args: { ...schedule, onChange: fn(), onSave: fn() },
  component: Reminders,
  id: "pageforge-planning-reminders",
  parameters: { layout: "fullscreen" },
  render: function Host(props) {
    const [reminders, setReminders] = useState(props.reminders);
    return (
      <div className="mx-auto max-w-3xl">
        <Reminders
          {...props}
          onChange={
            props.onChange &&
            ((id, changes) => {
              props.onChange?.(id, changes);
              setReminders((rows) =>
                rows.map((item) => (item.id === id ? { ...item, ...changes } : item)),
              );
            })
          }
          reminders={reminders}
        />
      </div>
    );
  },
} satisfies Meta<typeof Reminders>;

export default meta;
type Story = StoryObj<typeof meta>;

export const ScheduleSettings: Story = {
  play: async ({ canvas, canvasElement, userEvent, args }) => {
    const toggle = canvas.getByRole("switch", { name: "Enable Check mail" });
    await expect(toggle).not.toBeChecked();
    await userEvent.click(toggle);
    await expect(toggle).toBeChecked();
    await expect(args.onChange).toHaveBeenCalledWith("mail", { enabled: true });
    const repeat = canvas.getAllByRole("combobox", { name: "Repeat" })[1];
    if (!repeat) throw new Error("Missing recurrence picker");
    await userEvent.click(repeat);
    const menu = within(canvasElement.ownerDocument.body);
    await userEvent.click(await menu.findByRole("option", { name: "Weekdays" }));
    await waitFor(() =>
      expect(canvasElement.ownerDocument.body.style.pointerEvents).not.toBe("none"),
    );
    await expect(args.onChange).toHaveBeenCalledWith("mail", { recurrence: "weekdays" });
    await userEvent.click(canvas.getByRole("button", { name: "Save reminders" }));
    await expect(args.onSave).toHaveBeenCalledOnce();
  },
};
export const Saving: Story = { args: { saving: true }, globals: { mode: "dark", theme: "bloom" } };
export const SaveFailed: Story = {
  decorators: [
    (Story) => (
      <div className="mx-auto max-w-[22rem]">
        <Story />
      </div>
    ),
  ],
  play: async ({ args, canvas, userEvent }) => {
    if (!args.onSave) throw new Error("Missing reminder save handler");
    mocked(args.onSave).mockRejectedValueOnce(new Error("Fixture failure"));
    await userEvent.click(canvas.getByRole("button", { name: "Save reminders" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent(schedule.labels.saveFailed);
    const region = canvas.getByRole("region");
    await expect(region.scrollWidth).toBeLessThanOrEqual(region.clientWidth);
  },
};
export const ReadOnly: Story = { args: { onChange: undefined, onSave: undefined } };

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery stories={{ default: meta, ReadOnly, SaveFailed, ScheduleSettings }} wide />
  ),
};
