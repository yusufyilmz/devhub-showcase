import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { profile } from "@shared/types";

import { FieldVisibilityEditor } from "./FieldVisibilityEditor";

function Example() {
  const [draft, setDraft] = useState(profile);
  return <FieldVisibilityEditor onChange={setDraft} profile={draft} />;
}
const meta = {
  component: Example,
  title: "PageForge/Portfolio/Field Visibility Editor",
} satisfies Meta<typeof Example>;
export default meta;
export const Default: StoryObj<typeof meta> = {};
