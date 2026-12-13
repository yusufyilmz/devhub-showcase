import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { LanguageSelector } from "../../navigation/language-selector";
import { PlatformFooter, PlatformHeader, PlatformLayout } from "./index";

const languages = [
  { code: "EN", label: "English", value: "en" },
  { code: "TR", label: "Türkçe", value: "tr" },
];
const meta = {
  args: {
    children: (
      <div className="mx-auto max-w-[1200px] px-md py-2xl">
        <h1 className="text-3xl font-semibold">Website examples</h1>
      </div>
    ),
    footerLanguage: <LanguageSelector options={languages} value="en" />,
    headerLanguage: <LanguageSelector options={languages} presentation="compact" value="en" />,
    homePage: true,
  },
  component: PlatformLayout,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Platform/Layout/Platform Layout",
} satisfies Meta<typeof PlatformLayout>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Visitor: Story = {
  play: async ({ canvas, userEvent }) => {
    const button = canvas.getByRole("button", { name: "Appearance controls" });
    await userEvent.click(button);
    await expect(button).toHaveAttribute("aria-expanded", "true");
    await userEvent.click(button);
  },
};
export const SignedIn: Story = {
  args: { action: { href: "/avery/edit", signedIn: true }, createHref: "/studio/sites/new" },
};
export const Turkish: Story = {
  args: {
    children: <h1 className="p-xl text-3xl">Web sitesi örnekleri</h1>,
    footerLanguage: <LanguageSelector options={languages} value="tr" />,
    headerLanguage: <LanguageSelector options={languages} presentation="compact" value="tr" />,
    locale: "tr",
  },
};
export const Header: Story = {
  render: (args) => <PlatformHeader headerLanguage={args.headerLanguage} />,
};
export const Footer: Story = {
  render: (args) => <PlatformFooter footerLanguage={args.footerLanguage} />,
};
