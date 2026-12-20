import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SiteAssistant } from "./SiteAssistant";

const meta = {
  args: {
    enabled: true,
    locale: "en",
    pageId: "menu",
    pages: [
      { id: "home", title: "Home" },
      { id: "menu", title: "Menu" },
    ],
    sections: [{ id: "intro", title: "Seasonal plates" }],
    site: { id: "olive", title: "Olive Kitchen" },
  },
  component: SiteAssistant,
} satisfies Meta<typeof SiteAssistant>;
export default meta;
type Story = StoryObj<typeof meta>;
export const ChooseSection: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /Seasonal plates/ })).toHaveAttribute(
      "href",
      "/studio/sites/assistant?pageId=menu&placementId=intro&siteId=olive",
    );
  },
};
export const SavedDesign: Story = { args: { sections: null } };
export const Unavailable: Story = { args: { enabled: false, sections: null } };
export const Empty: Story = { args: { pageId: undefined, pages: [], sections: null } };
