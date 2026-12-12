import type { Meta, StoryObj } from "@storybook/react-vite";

import { profile } from "@shared/types";

import { StudioButton } from "../../actions/studio-button";
import { ThemeToggle } from "../../theme/theme-toggle/theme-toggle";
import { Brand } from "../brand";
import { SkipLink } from "../skip-link/SkipLink";
import { Header } from "./Header";

const fictional = {
  ...profile,
  github: "https://example.com",
  name: "Alex Morgan",
  portfolioLanguage: "en" as const,
};
const meta = {
  args: { profile: fictional },
  component: Header,
  tags: ["autodocs"],
  title: "UI Old/Navigation/Header",
} satisfies Meta<typeof Header>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {};
export const Spanish: Story = { args: { profile: { ...fictional, portfolioLanguage: "es" } } };
export const Turkish: Story = { args: { profile: { ...fictional, portfolioLanguage: "tr" } } };

export const Branded: Story = {
  args: {
    actions: (
      <>
        <StudioButton href="#sign-in" variant="outline">
          Sign in
        </StudioButton>
        <ThemeToggle />
      </>
    ),
    brand: <Brand />,
    links: [
      { href: "#examples", label: "Portfolio examples" },
      { href: "#questions", label: "Questions and answers" },
    ],
  },
  render: (args) => (
    <>
      <SkipLink href="#examples">Skip to content</SkipLink>
      <Header {...args} />
      <main id="examples" tabIndex={-1}>
        Portfolio examples
      </main>
    </>
  ),
};

const links = [
  { href: "#work", label: "Work" },
  { href: "#about", label: "About" },
  { href: "#contact", label: "Contact" },
];
const platformActions = (
  <>
    <StudioButton href="#sign-in" size="sm" variant="outline">
      Sign in
    </StudioButton>
    <ThemeToggle />
  </>
);

export const PlatformStart: Story = {
  args: { actions: platformActions, align: "start", links, variant: "platform" },
};
export const PlatformCenter: Story = {
  args: { actions: platformActions, align: "center", links, variant: "platform" },
};
export const PlatformEnd: Story = {
  args: { actions: platformActions, align: "end", links, variant: "platform" },
};
export const UserStart: Story = {
  args: { actions: <ThemeToggle />, align: "start", links, variant: "user" },
};
export const UserCenter: Story = {
  args: { actions: <ThemeToggle />, align: "center", links, variant: "user" },
};
export const UserEnd: Story = {
  args: { actions: <ThemeToggle />, align: "end", links, variant: "user" },
};
