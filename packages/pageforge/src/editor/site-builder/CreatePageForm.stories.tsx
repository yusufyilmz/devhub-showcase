import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { CreatePageForm } from "./CreatePageForm";

const meta = {
  args: {
    action: async (_previous, form) => ({ title: String(form.get("title") ?? "") }),
    back: "/studio",
    locale: "en",
    requestId: "11111111-1111-4111-8111-111111111111",
  },
  component: CreatePageForm,
  id: "apps-my-dev-studio-views-pageforge-create-page-form",
  title: "PageForge/Site/Create Page Form",
} satisfies Meta<typeof CreatePageForm>;

export default meta;
type Story = StoryObj<typeof meta>;

export const FirstPage: Story = {};
export const ExistingSite: Story = { args: { locale: "tr", siteTitle: "Olive Kitchen" } };

export const OrderedSplit: Story = {
  args: { siteTitle: "Olive Kitchen" },
  play: async ({ canvas, userEvent }) => {
    const click = (name: string) => userEvent.click(canvas.getByRole("button", { name }));
    await userEvent.type(canvas.getByRole("textbox", { name: "Page title" }), "Services");
    await click("Split");
    await click("Choose sections");
    await click("Hero");
    await click("Service accordion");
    await click("Move Service accordion up");
    await click("Back to layout");
    await expect(canvas.getByRole("button", { name: "Split" })).toHaveAttribute(
      "aria-pressed",
      "true",
    );
    await expect(canvas.getByRole("button", { name: "Move Hero down" })).toBeDisabled();
  },
};

export const RetryCover: Story = {
  args: {
    action: async (_previous, form) => ({ error: "capacity", title: String(form.get("title")) }),
  },
  play: async ({ canvas, userEvent }) => {
    const title = canvas.getByRole("textbox", { name: "Page title" });
    await userEvent.type(title, "Our studio");
    await userEvent.click(canvas.getByRole("button", { name: "Simple page" }));
    await userEvent.click(canvas.getByRole("button", { name: "Cover" }));
    await userEvent.click(canvas.getByRole("button", { name: "Create page" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("plan limit");
    await expect(title).toHaveValue("Our studio");
  },
};
