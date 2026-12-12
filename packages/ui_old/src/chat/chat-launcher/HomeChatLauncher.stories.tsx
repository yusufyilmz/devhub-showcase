import type { Meta, StoryObj } from "@storybook/react-vite";

import { HomeChatLauncher } from "./chat-launcher";

const meta = {
  component: HomeChatLauncher,
  parameters: { layout: "fullscreen" },
  title: "UI Old/Chat/Chat Launcher/Home Chat Launcher",
} satisfies Meta<typeof HomeChatLauncher>;

export default meta;

export const HomepageBackdrop: StoryObj<typeof meta> = {};
