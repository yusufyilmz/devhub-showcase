import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { type GoogleImportField, type GoogleProfileReview, profile } from "@internal/types";

import { GoogleImportReview } from "./GoogleImportReview";

function Review({ initial, onApply }: { initial: GoogleProfileReview; onApply: () => void }) {
  const [selected, onSelect] = useState<GoogleImportField[]>([]);
  const [review, onChange] = useState(initial);
  return (
    <GoogleImportReview
      onApply={onApply}
      onChange={onChange}
      onSelect={onSelect}
      profile={profile}
      review={review}
      selected={selected}
    />
  );
}

const meta = {
  args: {
    initial: { notes: [], suggestions: [{ field: "name", value: "Alex Morgan" }] },
    onApply: fn(),
  },
  component: Review,
} satisfies Meta<typeof Review>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ConfirmFields: Story = {
  play: async ({ canvas, userEvent, args }) => {
    const apply = canvas.getByRole("button", { name: "Apply selected Google details to draft" });
    await expect(apply).toBeDisabled();
    await userEvent.click(canvas.getByRole("checkbox", { name: "Replace Full name" }));
    await userEvent.click(apply);
    await expect(args.onApply).toHaveBeenCalledOnce();
  },
};

export const NoSuggestions: Story = { args: { initial: { notes: [], suggestions: [] } } };
