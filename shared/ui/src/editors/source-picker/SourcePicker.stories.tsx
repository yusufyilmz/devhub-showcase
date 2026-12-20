import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { Briefcase } from "lucide-react";
import { expect, fn } from "storybook/test";

import { SourcePicker, type SourcePickerProps } from "./SourcePicker";

const items = [
  { art: "signal-cover", id: "studio", title: "Studio redesign" },
  { art: "atlas-interface", id: "case-study", title: "Portfolio case study" },
  { art: "form-study", id: "design-system", title: "Design system" },
].map(({ art, id, title }) => ({
  id,
  thumbnail: (
    // biome-ignore lint/performance/noImgElement: Static artwork for a framework-independent story.
    <img
      alt=""
      className="size-full object-cover"
      height={31}
      src={`/examples/${art}.svg`}
      width={51}
    />
  ),
  title,
}));

const meta = {
  args: {
    items,
    note: "Private projects stay hidden on your public page.",
    onItemIdsChange: () => undefined,
    onSourceChange: () => undefined,
    options: [{ icon: <Briefcase />, id: "projects", label: "Projects" }],
  },
  component: SourcePicker,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=3080-48138",
    },
  },
  title: "UI/Editors/Source Picker",
} satisfies Meta<SourcePickerProps>;

export default meta;
type Story = StoryObj<SourcePickerProps>;

export const OwnContent: Story = {
  play: async ({ canvas, userEvent }) => {
    const own = canvas.getByRole("radio", { name: "Own content" });
    await userEvent.tab();
    await expect(own).toHaveFocus();
    await userEvent.keyboard("{ArrowRight}");
    await expect(canvas.getByRole("radio", { name: "Projects" })).toBeChecked();
    const all = canvas.getByRole("checkbox", { name: "All current and future items" });
    const studio = canvas.getByRole("checkbox", { name: "Studio redesign" });
    await expect(all).toBeChecked();
    await userEvent.click(studio);
    await expect(studio).not.toBeChecked();
    await expect(all).not.toBeChecked();
    await userEvent.click(all);
    await expect(studio).toBeChecked();
    await userEvent.click(canvas.getByText("Own content"));
    await expect(own).toBeChecked();
    await expect(canvas.queryByRole("checkbox")).toBeNull();
  },
  render: function Editable(args) {
    const [source, setSource] = useState(args.source);
    const [itemIds, setItemIds] = useState(args.itemIds);
    return (
      <div className="max-w-[312px]">
        <SourcePicker
          {...args}
          itemIds={itemIds}
          onItemIdsChange={setItemIds}
          onSourceChange={(value) => {
            setSource(value);
            setItemIds(undefined);
          }}
          source={source}
        />
      </div>
    );
  },
};

export const AllVariants: Story = {
  render: (args) => (
    <div className="grid max-w-[968px] gap-md sm:grid-cols-2 lg:grid-cols-3">
      <SourcePicker {...args} />
      <SourcePicker {...args} source="projects" />
      <SourcePicker {...args} itemIds={["studio", "case-study"]} source="projects" />
      <SourcePicker {...args} itemIds={[]} source="projects" />
      <SourcePicker {...args} items={[]} source="projects" />
    </div>
  ),
};

export const NarrowEditor: Story = {
  args: {
    onSourceChange: fn(),
    options: [
      { id: "projects", label: "Projects" },
      { id: "experience", label: "Experience" },
      { id: "education", label: "Education" },
    ],
  },
  play: async ({ canvas, userEvent, args }) => {
    const editor = canvas.getByTestId("narrow-editor");
    await expect(editor.scrollWidth).toBeLessThanOrEqual(editor.clientWidth);
    await userEvent.click(canvas.getByText("Education"));
    await expect(args.onSourceChange).toHaveBeenCalledWith("education");
  },
  render: (args) => (
    <div className="w-full max-w-[280px] [&_input]:w-full" data-testid="narrow-editor">
      <SourcePicker {...args} />
    </div>
  ),
};
