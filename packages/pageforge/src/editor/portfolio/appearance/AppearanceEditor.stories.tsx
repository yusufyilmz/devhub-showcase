import { useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, screen } from "storybook/test";

import type { PortfolioProfile } from "@internal/types";

import { AppearanceEditor } from "./AppearanceEditor";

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
  title: "PageForge/Portfolio/Appearance/Appearance Editor",
} satisfies Meta<typeof Example>;

export default meta;
export const Default: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByText("Soft violet"));
    await expect(canvas.getByRole("radio", { name: "Soft violet" })).toBeChecked();
    await userEvent.click(canvas.getByRole("button", { name: "Preview dark" }));
    await expect(canvas.getByRole("region", { name: "Portfolio theme preview" })).toHaveAttribute(
      "data-mode",
      "dark",
    );
    await expect(canvas.getByRole("combobox", { name: "Default color mode" })).toHaveTextContent(
      "Light",
    );
    await expect(canvas.getByRole("radio", { name: "Soft violet" })).toBeChecked();
  },
};

export const HeroBackground: StoryObj<typeof meta> = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("checkbox", { name: "Use hero background" }));
    await userEvent.click(canvas.getByRole("combobox", { name: "Background type" }));
    await userEvent.click(await screen.findByRole("option", { name: "Video" }));
    await expect(canvas.getByLabelText("Video poster URL")).toBeVisible();
    await userEvent.click(canvas.getByRole("button", { name: "Remove hero background" }));
    await expect(canvas.queryByLabelText("Video poster URL")).not.toBeInTheDocument();
  },
};
