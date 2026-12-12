import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  type AppearanceMode,
  type AppearancePreference,
  ControlledAppearanceOptions,
} from "../../effects/appearance/AppearanceOptions";
import { CustomizerGroup, type CustomizerGroupName } from "./CustomizerGroup";

const meta = {
  args: { group: "font" },
  component: CustomizerGroup,
  parameters: {
    design: {
      type: "figma",
      url: "https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=1336-6128",
    },
  },
  title: "UI/Editors/Customizer Group",
} satisfies Meta<typeof CustomizerGroup>;
export default meta;
type Story = StoryObj<typeof meta>;

const sections = {
  color: "Color",
  font: "Font",
  motion: "Motion",
  size: "Size",
  surface: "Surface",
} as const satisfies Record<CustomizerGroupName, string>;

/** One group card with its real choice tiles, starting on "Page default". */
function Group({ group }: { group: CustomizerGroupName }) {
  const [mode, setMode] = useState<AppearanceMode>("system");
  const [values, setValues] = useState<Partial<Record<AppearancePreference, string>>>({});
  return (
    <CustomizerGroup group={group}>
      <ControlledAppearanceOptions
        mode={mode}
        onModeChange={setMode}
        onValueChange={(key, value) => setValues((current) => ({ ...current, [key]: value }))}
        section={sections[group]}
        values={values}
      />
    </CustomizerGroup>
  );
}

/** The five groups from Figma: Color, Font, Size, Surface and Motion. */
export const Groups: Story = {
  render: () => (
    <div className="grid items-start gap-sm md:grid-cols-2 xl:grid-cols-5">
      {(Object.keys(sections) as CustomizerGroupName[]).map((group) => (
        <Group group={group} key={group} />
      ))}
    </div>
  ),
};

/** A single group; pick a tile and it becomes the selected one. */
export const Font: Story = {
  play: async ({ canvas, userEvent }) => {
    const bold = canvas.getByRole("button", { name: "Weight: Bold" });
    await userEvent.click(bold);
    await expect(bold).toHaveAttribute("aria-pressed", "true");
  },
  render: () => (
    <div className="max-w-sm">
      <Group group="font" />
    </div>
  ),
};
