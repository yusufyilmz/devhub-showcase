import type { Meta, StoryObj } from "@storybook/react-vite";

import { Textarea } from "./textarea";

const meta = { component: Textarea, title: "UI Old/Forms/Textarea" } satisfies Meta<
  typeof Textarea
>;
export default meta;
type Story = StoryObj<typeof meta>;

export const ApprovedStates: Story = {
  render: () => (
    <div className="grid w-full max-w-[310px] gap-md">
      {(["default", "portfolio"] as const).map((size) => (
        <div className="grid gap-sm" key={size}>
          <Textarea
            aria-label={`Empty ${size} description`}
            placeholder="Add a short description"
            size={size}
          />
          <Textarea
            aria-label={`Filled ${size} description`}
            defaultValue="Add a short description"
            size={size}
          />
          <Textarea
            aria-invalid
            aria-label={`Invalid ${size} description`}
            defaultValue="Description is too short"
            size={size}
          />
          <Textarea
            aria-label={`Disabled ${size} description`}
            defaultValue="Add a short description"
            disabled
            size={size}
          />
        </div>
      ))}
      <div className="w-full max-w-[242px]" lang="tr">
        <Textarea
          aria-label="Portfolyo açıklaması"
          defaultValue="Projelerinizi ve iş deneyiminizi bir araya getiren portfolyo açıklaması. Başvuru için kısa bir özet ekleyin."
        />
      </div>
    </div>
  ),
};
