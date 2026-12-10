import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "../../forms/select";
import { CustomizerField } from "./CustomizerField";

const preferences = [
  { label: "System", value: "system" },
  { label: "Page default", value: "page-default" },
  { label: "Light", value: "light" },
  { label: "Dark", value: "dark" },
];

/** The Figma field: a label over a full-width Select. */
function PreferenceSelect({ defaultValue }: { defaultValue: string }) {
  return (
    <Select defaultValue={defaultValue}>
      <SelectTrigger className="w-full" id="theme-pref">
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {preferences.map((preference) => (
          <SelectItem key={preference.value} value={preference.value}>
            {preference.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}

const meta = {
  args: {
    children: <PreferenceSelect defaultValue="system" />,
    controlId: "theme-pref",
    label: "Preference",
  },
  component: CustomizerField,
  decorators: [
    (Story) => (
      <div className="w-64">
        <Story />
      </div>
    ),
  ],
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-6114",
    },
  },
  title: "UI V2/Editors/Customizer Field",
} satisfies Meta<typeof CustomizerField>;
export default meta;
type Story = StoryObj<typeof meta>;

/** A choice made on this scope. */
export const Selected: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("combobox", { name: "Preference" })).toHaveTextContent("System");
  },
};
/** Falls back to the page setting. */
export const Inherited: Story = {
  args: { children: <PreferenceSelect defaultValue="page-default" />, preference: "inherited" },
};
