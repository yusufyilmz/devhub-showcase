import type { Meta, StoryObj } from "@storybook/react-vite";

import { getMessages } from "@shared/i18n";

import { ThemeToggle } from "../../theme/theme-toggle";
import { LoginPanel } from "./login-panel";
import { LoginTitle } from "./login-title";
import { loginSiteSettings } from "./site-settings";

const text = getMessages("en").login.siteLoginScreen["my-dev-studio"];
const settings = loginSiteSettings["my-dev-studio"];
const meta = {
  args: {
    animateVisual: true,
    backHref: settings.backHref,
    backLabel: text.backLabel,
    brand: text.brand,
    brandActions: <ThemeToggle />,
    description: text.description,
    eyebrow: text.eyebrow,
    googleAction: "#storybook-google",
    sessionEndpoint: "#storybook-session",
    submitLabel: text.submitLabel,
    successPath: "#storybook-success",
    title: <LoginTitle emphasis={settings.titleEmphasis} lines={text.titleLines} />,
  },
  component: LoginPanel,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "UI/Forms/Site Login/Sign In Page",
} satisfies Meta<typeof LoginPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const SignInError: Story = { args: { initialError: text.errors.google_failed } };
