import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { ThemeToggle } from "../../navigation/theme-toggle";
import { SiteLoginScreen } from "./site-login-screen";

const meta = {
  args: {
    brandActions: <ThemeToggle />,
    signInWithGoogle: fn(async () => {}),
    site: "my-dev-studio",
  },
  component: SiteLoginScreen,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Forms/Site Login/Sign In Page",
} satisfies Meta<typeof SiteLoginScreen>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas, userEvent }) => {
    const password = canvas.getByLabelText("Password");
    await userEvent.click(canvas.getByRole("button", { name: "Show password" }));
    await expect(password).toHaveAttribute("type", "text");
    await userEvent.click(canvas.getByRole("button", { name: "Hide password" }));
    await expect(password).toHaveAttribute("type", "password");
  },
};
export const SignInError: Story = { args: { errorCode: "google_failed" } };
export const PasswordOnly: Story = { args: { googleEnabled: false } };
