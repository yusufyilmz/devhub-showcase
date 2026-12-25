import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PageBanner } from "@mystudio/ui/page-banner";

import { exampleFooter, turkishLayout } from "../../__mocks__/layout";
import { StoryGallery } from "../../__mocks__/StoryGallery";
import { UserMenuTrigger } from "../../navigation/profile-menu";
import { SearchBar } from "../../navigation/search-bar";
import { StudioLayout } from "./index";

const meta = {
  args: {
    children: (
      <main className="mx-auto max-w-[1200px] px-lg py-2xl" id="admin-content">
        <h1 className="text-3xl font-semibold">Your sites</h1>
      </main>
    ),
    footerGroups: exampleFooter("/studio"),
    links: [
      { href: "/studio", label: "Workspace" },
      { href: "/studio/sites", label: "Sites" },
      { href: "/#examples", label: "Examples" },
      { href: "/#questions", label: "Help" },
    ],
    tools: <UserMenuTrigger initials="AR" name="Alex Rivera" subtitle="Pro plan" />,
  },
  component: StudioLayout,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Layout/Studio/Studio Layout",
} satisfies Meta<typeof StudioLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Workspace: Story = {};
export const Editor: Story = {
  args: {
    children: (
      <main className="mx-auto max-w-[1200px] p-xl" id="admin-content">
        <PageBanner
          description="Review draft changes before publishing."
          eyebrow="Portfolio editor"
          title="Edit your portfolio"
        />
      </main>
    ),
    showFooter: false,
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("contentinfo")).toBeNull();
  },
};
export const Search: Story = {
  args: { search: <SearchBar aria-label="Search Studio" placeholder="Design system" /> },
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText("Search Studio");
    await userEvent.type(field, "Page");
    await expect(field).toHaveValue("Page");
  },
};
export const Turkish: Story = {
  args: {
    children: (
      <main className="p-xl" id="admin-content">
        <h1 className="text-3xl">Hesap ayarları</h1>
      </main>
    ),
    links: [
      { href: "/studio", label: "Çalışma alanı" },
      { href: "/tr#examples", label: "Örnekler" },
      { href: "/tr#questions", label: "Yardım" },
    ],
    ...turkishLayout,
    footerGroups: exampleFooter("/studio", true),
    labels: {
      navigation: "Stüdyo gezinme menüsü",
      skip: "İçeriğe geç",
      switchToDark: "Koyu temaya geç",
      switchToLight: "Açık temaya geç",
    },
  },
};
export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery stories={{ default: meta, Editor, Search, Turkish, Workspace }} wide />
  ),
};
