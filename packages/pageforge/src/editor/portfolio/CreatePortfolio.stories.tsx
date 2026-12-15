import type { ComponentProps } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, screen } from "storybook/test";

import { CreatePortfolio } from "./CreatePortfolio";

const meta = {
  args: {
    createAction: fn<ComponentProps<typeof CreatePortfolio>["createAction"]>(async () => ({
      id: "portfolio-1",
    })),
    onCreated: fn(),
  },
  component: CreatePortfolio,
  title: "PageForge/Portfolio/Create Portfolio",
} satisfies Meta<typeof CreatePortfolio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Create: Story = {
  play: async ({ args, canvas, userEvent }) => {
    await userEvent.type(canvas.getByRole("textbox", { name: /^Name$/ }), "Alex Morgan");
    await userEvent.type(canvas.getByRole("textbox", { name: "Username" }), "alex-morgan");
    await userEvent.click(canvas.getByRole("combobox", { name: "Portfolio layout" }));
    await userEvent.click(await screen.findByRole("option", { name: "Engineer" }));
    await userEvent.click(canvas.getByRole("button", { name: "Create private portfolio" }));
    await expect(args.createAction).toHaveBeenCalledWith(
      expect.stringContaining('"portfolioType":"engineer"'),
    );
    await expect(args.onCreated).toHaveBeenCalledWith("portfolio-1");
  },
};

export const UsernameTaken: Story = {
  args: { createAction: fn(async () => ({ error: "Username is already taken." })) },
  play: async ({ args, canvas, userEvent }) => {
    const name = canvas.getByRole("textbox", { name: /^Name$/ });
    await userEvent.type(name, "Alex Morgan");
    await userEvent.type(canvas.getByRole("textbox", { name: "Username" }), "alex-morgan");
    await userEvent.click(canvas.getByRole("button", { name: "Create private portfolio" }));
    await expect(await canvas.findByRole("alert")).toHaveTextContent("Username is already taken.");
    await expect(name).toHaveValue("Alex Morgan");
    await expect(args.onCreated).not.toHaveBeenCalled();
  },
};
