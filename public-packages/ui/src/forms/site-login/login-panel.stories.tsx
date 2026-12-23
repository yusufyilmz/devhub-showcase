import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect, fn } from "storybook/test";

import { StoryGallery } from "../../story-helpers/StoryGallery";
import { LoginPanel } from "./login-panel";

const meta = {
  args: {
    description: "Manage and publish your portfolio.",
    googleAction: "#storybook-google",
    sessionEndpoint: "#storybook-session",
    successPath: "#storybook-success",
    title: "Storybook App UI/Forms/Site Login/Login Panel",
  },
  component: LoginPanel,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Forms/Site Login/Login Panel",
} satisfies Meta<typeof LoginPanel>;

export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {};
export const LocalLogin: Story = { args: { localTestEndpoint: "#storybook-local-login" } };
export const WithError: Story = {
  args: { initialError: "The sign-in session expired. Please try again." },
};
export const Branded: Story = { args: { brand: "Mystudio", eyebrow: "YOUR PRIVATE WORKSPACE" } };
export const WithNotice: Story = {
  args: {
    notice: <p className="text-xs text-muted-foreground">Review the policies before continuing.</p>,
  },
};

export const HeadingHidden: Story = { args: { showHeading: false } };

const loginReviewArgs = {
  description: "Sign in to manage your portfolio and downloadable CV.",
  eyebrow: "YOUR CONTENT. YOUR CONTROL.",
  googleAction: fn(async () => {}),
  showProviderIcon: false,
  submitLabel: "Open Studio",
  title: "Welcome to your portfolio studio.",
};

export const BackgroundMotion: Story = {
  args: loginReviewArgs,
  globals: { mode: "dark" },
  play: async ({ canvas, userEvent }) => {
    const password = canvas.getAllByLabelText("Password")[1];
    if (!password) throw new Error("Missing password field for the Float example");
    await userEvent.click(password);
    await expect(password).toHaveFocus();
    await expect(password).toHaveAttribute("type", "password");
  },
  render: (args) => (
    <div className="mx-auto grid max-w-5xl items-start gap-lg p-md md:grid-cols-2">
      <section>
        <h2 className="text-center text-sm font-semibold">Static</h2>
        <LoginPanel {...args} backgroundMotion="static" contentId="login-static" />
      </section>
      <section>
        <h2 className="text-center text-sm font-semibold">Float</h2>
        <LoginPanel {...args} backgroundMotion="float" contentId="login-float" />
      </section>
    </div>
  ),
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <StoryGallery
      stories={{
        Branded,
        Default,
        default: meta,
        HeadingHidden,
        LocalLogin,
        WithError,
        WithNotice,
      }}
      wide
    />
  ),
};
