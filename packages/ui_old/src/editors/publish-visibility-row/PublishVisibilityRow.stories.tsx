import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { PublishVisibilityRow } from "./PublishVisibilityRow";

function Example(props: {
  changed?: boolean;
  description?: string;
  isPublic: boolean;
  inMenu: boolean;
  layout?: "wide" | "compact";
  pageTitle: string;
}) {
  const [isPublic, setPublic] = useState(props.isPublic);
  const [inMenu, setInMenu] = useState(props.inMenu);
  return (
    <PublishVisibilityRow
      {...props}
      inMenu={inMenu}
      isPublic={isPublic}
      onInMenuChange={setInMenu}
      onPublicChange={setPublic}
    />
  );
}

const meta = {
  args: {
    description: "Homepage · Published",
    inMenu: true,
    isPublic: true,
    layout: "wide",
    pageTitle: "Home",
  },
  component: Example,
  tags: ["autodocs"],
  title: "UI Old/Editors/Publish Visibility Row",
} satisfies Meta<typeof Example>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Public: Story = {};
export const Unlisted: Story = { args: { inMenu: false } };
export const Private: Story = {
  args: { description: "Private draft", inMenu: false, isPublic: false },
};
export const Changed: Story = { args: { changed: true } };
export const Compact: Story = { args: { layout: "compact" } };
