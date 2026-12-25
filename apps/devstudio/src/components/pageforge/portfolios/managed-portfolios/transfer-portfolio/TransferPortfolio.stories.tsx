import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn, spyOn } from "storybook/test";

import type { TransferPortfolioProps } from "@/types/managed-portfolios/transfer-portfolio/types";

import { TransferPortfolio } from "./TransferPortfolio";

const meta = {
  args: {
    onTransferred: fn(),
    revision: 7,
    transferAction: fn<TransferPortfolioProps["transferAction"]>(async () => ({ ok: true })),
  },
  component: TransferPortfolio,
  tags: ["autodocs"],
  title: "Studio/transfer-portfolio/TransferPortfolio",
} satisfies Meta<typeof TransferPortfolio>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ args, canvas, userEvent }) => {
    const recipient = canvas.getByRole("textbox", { name: /Owner account email/ });
    await userEvent.type(recipient, "owner@example.com");
    await expect(recipient).toHaveValue("owner@example.com");
    await expect(args.transferAction).not.toHaveBeenCalled();
  },
};

export const Pending: Story = {
  args: {
    transferAction: fn<TransferPortfolioProps["transferAction"]>(
      () => new Promise<never>(() => {}),
    ),
  },
  play: async ({ args, canvas, userEvent }) => {
    const confirmation = spyOn(window, "confirm").mockReturnValue(true);
    try {
      await userEvent.type(
        canvas.getByRole("textbox", { name: /Owner account email/ }),
        "owner@example.com",
      );
      await userEvent.click(canvas.getByRole("button", { name: "Transfer portfolio" }));
      await expect(canvas.getByRole("button", { name: "Transferring…" })).toBeDisabled();
      await expect(args.transferAction).toHaveBeenCalledWith(
        JSON.stringify({ email: "owner@example.com", revision: args.revision }),
      );
    } finally {
      confirmation.mockRestore();
    }
  },
};

export const Rejected: Story = {
  args: {
    transferAction: fn<TransferPortfolioProps["transferAction"]>(async () => ({
      error: "The recipient already has a portfolio.",
    })),
  },
  play: async ({ args, canvas, userEvent }) => {
    const confirmation = spyOn(window, "confirm").mockReturnValue(true);
    try {
      await userEvent.type(
        canvas.getByRole("textbox", { name: /Owner account email/ }),
        "owner@example.com",
      );
      await userEvent.click(canvas.getByRole("button", { name: "Transfer portfolio" }));
      await expect(await canvas.findByRole("alert")).toHaveTextContent(
        "The recipient already has a portfolio.",
      );
      await expect(canvas.getByRole("button", { name: "Transfer portfolio" })).toBeEnabled();
      await expect(args.onTransferred).not.toHaveBeenCalled();
    } finally {
      confirmation.mockRestore();
    }
  },
};
