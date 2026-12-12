import type { Meta, StoryObj } from "@storybook/react-vite";
import { fn } from "storybook/test";

import { ThemeToggle } from "../../theme/theme-toggle/theme-toggle";
import { SiteLoginScreen } from "./site-login-screen";

const meta = {
  args: {
    brandActions: <ThemeToggle />,
    signInWithGoogle: fn(async () => {}),
    site: "my-dev-studio",
  },
  component: SiteLoginScreen,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI Old/Forms/Site Login/Sign In Page",
} satisfies Meta<typeof SiteLoginScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SignInError: Story = { args: { errorCode: "google_failed" } };
export const PasswordOnly: Story = { args: { googleEnabled: false } };
