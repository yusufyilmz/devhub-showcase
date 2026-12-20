import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen } from "storybook/test";

import { createEmptyProfile } from "@internal/types";

import { CustomSectionsEditor } from "./CustomSectionsEditor";

const meta = {
  args: { onChange: fn(), profile: createEmptyProfile({ email: "studio@example.test" }) },
  component: CustomSectionsEditor,
  render: function Draft(args) {
    const [profile, setProfile] = useState(args.profile);
    return (
      <CustomSectionsEditor
        {...args}
        onChange={(next) => {
          args.onChange(next);
          setProfile(next);
        }}
        profile={profile}
      />
    );
  },
  title: "PageForge/Portfolio/Section Editors/Custom Sections Editor",
} satisfies Meta<typeof CustomSectionsEditor>;
export default meta;
type Story = StoryObj<typeof meta>;

export const NewSection: Story = {
  play: async ({ canvas, userEvent, args }) => {
    await userEvent.click(canvas.getByRole("combobox", { name: "Section starter" }));
    await userEvent.click(await screen.findByRole("option", { name: "FAQ" }));
    await userEvent.click(canvas.getByRole("button", { name: "Add custom section" }));
    await expect(args.onChange).toHaveBeenCalledTimes(1);
    const title = canvas.getByRole("textbox", { name: "Section name" });
    await userEvent.clear(title);
    await userEvent.type(title, "Booking questions");
    await expect(title).toHaveValue("Booking questions");
  },
};
export const Library: Story = { args: { focused: true, libraryDefaultOpen: true } };
