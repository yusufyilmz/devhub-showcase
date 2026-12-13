import type { Meta, StoryObj } from "@storybook/react-vite";

import { CreatePageForm } from "./create-page-form";

const meta = {
  args: {
    action: async (_previous, form) => ({ title: String(form.get("title") ?? "") }),
    back: "/studio",
    locale: "en",
    requestId: "11111111-1111-4111-8111-111111111111",
  },
  component: CreatePageForm,
  title: "Packages/Pageforge/Reference/Studio/Views/Create Page Form",
} satisfies Meta<typeof CreatePageForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {};
export const ExistingSite: Story = { args: { locale: "tr", siteTitle: "Olive Kitchen" } };
