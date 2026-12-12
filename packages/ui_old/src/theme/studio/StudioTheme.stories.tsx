import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import type { PortfolioProfile } from "@shared/types";

import { AppearanceEditor } from ".";

const sample: PortfolioProfile = {
  about: [],
  appearance: { accent: "cyan", defaultTheme: "light", theme: "studio" },
  education: [],
  email: "",
  experiences: [],
  github: "",
  languages: [],
  linkedin: "",
  location: "Barcelona",
  name: "Mina Chen",
  phone: "",
  projects: [],
  skills: {},
  summary: "I design and build accessible tools for small teams.",
  title: "Product engineer",
  website: "",
};

function Example() {
  const [profile, setProfile] = useState(sample);
  return <AppearanceEditor onChange={setProfile} profile={profile} />;
}

const meta = {
  component: Example,
  title: "UI Old/Theme/Studio/Studio Theme",
} satisfies Meta<typeof Example>;

export default meta;
export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Soft violet"));
    await expect(canvas.getByRole("radio", { name: "Soft violet" })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Preview dark" }));
    await expect(canvas.getByRole("radio", { name: "Soft violet" })).toBeChecked();
  },
};
