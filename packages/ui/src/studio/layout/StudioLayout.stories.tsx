import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { UserMenuTrigger } from "../../navigation/profile-menu";
import { SearchField } from "../../navigation/search-field";
import { StudioHeading } from "../studio-heading/StudioHeading";
import { StudioFooter, StudioHeader, StudioLayout } from "./index";

const meta = {
  args: {
    children: (
      <main className="mx-auto max-w-[1200px] px-lg py-2xl" id="admin-content">
        <h1 className="text-3xl font-semibold">Your sites</h1>
      </main>
    ),
    links: [{ href: "/studio/sites", label: "Sites" }],
    tools: <UserMenuTrigger initials="AR" name="Alex Rivera" subtitle="Pro plan" />,
  },
  component: StudioLayout,
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof StudioLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Workspace: Story = {};
export const Editor: Story = {
  args: {
    children: (
      <main className="mx-auto max-w-[1200px] p-xl" id="admin-content">
        <StudioHeading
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
export const Turkish: Story = {
  args: {
    children: (
      <main className="p-xl" id="admin-content">
        <h1 className="text-3xl">Hesap ayarları</h1>
      </main>
    ),
    links: [],
    locale: "tr",
  },
};
export const Header: Story = {
  play: async ({ canvas, userEvent }) => {
    const field = canvas.getByLabelText("Search Studio");
    await userEvent.type(field, "Page");
    await expect(field).toHaveValue("Page");
  },
  render: (args) => (
    <StudioHeader
      search={<SearchField aria-label="Search Studio" placeholder="Design system" />}
      tools={args.tools}
    />
  ),
};
export const Footer: Story = { render: () => <StudioFooter /> };
