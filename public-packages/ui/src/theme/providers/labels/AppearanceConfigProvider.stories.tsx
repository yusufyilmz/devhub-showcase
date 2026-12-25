import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { AppearanceOptions } from "../../appearance/appearance-options/AppearanceOptions";
import { AppearanceConfigProvider } from "./AppearanceConfigProvider";
import type { AppearanceLabels } from "./appearance-config-context";

const turkish: AppearanceLabels = {
  categories: "Görünüm kategorileri",
  clearSearch: "Aramayı temizle",
  colorMode: "Renk modu",
  defaultOption: "Varsayılan",
  empty: "Ayar bulunamadı.",
  locale: "tr",
  names: {
    Color: "Renk",
    Effects: "Efektler",
    Font: "Yazı tipi",
    Motion: "Hareket",
    "mode.dark": "koyu",
    "mode.light": "açık",
    "mode.system": "sistem",
    "portfolio-theme": "Portfolyo teması",
    Size: "Boyut",
    Surface: "Yüzey",
    Theme: "Tema",
    theme: "Arayüz teması",
  },
  pageDefault: "Sayfa varsayılanı",
  reset: "Görünümü sıfırla",
  search: "Görünümde ara",
  searchPlaceholder: "Ayarlarda ara…",
};

const meta = {
  component: AppearanceConfigProvider,
  parameters: { layout: "padded" },
  render: (args) => (
    <AppearanceConfigProvider {...args}>
      <AppearanceOptions />
    </AppearanceConfigProvider>
  ),
  tags: ["autodocs"],
  title: "UI/theme/providers/Labels/Appearance Config Provider",
} satisfies Meta<typeof AppearanceConfigProvider>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = { args: { children: null } };

export const Turkish: Story = {
  args: { children: null, labels: turkish },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("button", { name: "Görünümü sıfırla" })).toBeVisible();
  },
};

export const HiddenSettings: Story = {
  args: { children: null, hidden: ["companion", "portfolio-theme"] },
  play: async ({ canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("searchbox", { name: "Search appearance" }), "companion");
    await expect(canvas.queryByRole("button", { name: "Hide companion" })).toBeNull();
  },
};

export const Variants: Story = {
  args: { children: null },
  render: () => (
    <div className="grid gap-lg">
      <AppearanceConfigProvider labels={turkish}>
        <AppearanceOptions />
      </AppearanceConfigProvider>
      <AppearanceConfigProvider hidden={["companion", "portfolio-theme"]}>
        <AppearanceOptions />
      </AppearanceConfigProvider>
    </div>
  ),
};
