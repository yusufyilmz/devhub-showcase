import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import {
  AssistantReviewAndSources,
  ChatInteractionReview,
  ChatThemeReview,
} from "./ChatReview.examples";

/** Storybook versions of the Chat review boards on the Figma page "02.16 - UI / Chat". */
const meta = { id: "ui-chat-review", parameters: { layout: "padded" } } satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

/** Board 07 · Chat interaction and motion review (Figma 2768:3364). */
export const InteractionAndMotion: Story = {
  play: async ({ canvas, userEvent }) => {
    await userEvent.click(canvas.getByRole("button", { name: "Simulate send" }));
    await expect(canvas.getByRole("button", { name: "Simulate stop" })).toBeEnabled();
    await userEvent.click(canvas.getByRole("button", { name: "Simulate stop" }));
    await userEvent.click(canvas.getByRole("button", { name: "Restore draft specimen" }));
    await expect(canvas.getAllByDisplayValue("Help me organize my portfolio.")[0]).toBeVisible();

    await userEvent.click(canvas.getByRole("button", { name: "Simulate error" }));
    await expect(canvas.getByRole("alert")).toHaveTextContent(
      "The request failed. Your prompt is saved.",
    );
    await userEvent.click(canvas.getByRole("button", { name: "Retry" }));
    const prompt = canvas.getByRole("textbox", { name: "Prompt" });
    await expect(prompt).toHaveFocus();
    await expect(prompt).toHaveValue("Polish the hero copy for my portfolio");
    await expect(canvas.getByText("Generating…")).toBeVisible();
  },
  render: () => <ChatInteractionReview />,
};

/** Board 05 · Assistant review and sources (Figma 2768:3785). */
export const AssistantReviewSources: Story = {
  name: "Assistant review and sources",
  render: () => <AssistantReviewAndSources />,
};

/** Board 06 · Chat theme review (Figma 1164:21666). Companion scenarios live in AgentCompanion. */
export const ThemeReview: Story = {
  render: () => <ChatThemeReview />,
};
