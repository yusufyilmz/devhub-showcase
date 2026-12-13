import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import { PageHeading } from "./PageHeading";

const meta = {
  component: PageHeading,
  title: "UI Old/Typography/Page Heading",
} satisfies Meta<typeof PageHeading>;

export default meta;
type Story = StoryObj<typeof meta>;

const roles = [
  "off",
  "standard",
  "standard-accent",
  "cinematic",
  "landing",
  "app-page",
  "centered-page",
] as const;
const breadcrumb = "Çalışma alanı / Uluslararası portfolyo projelerim";
const heading = {
  description: "Manage and organize your projects in one place.",
  eyebrow: "WORKSPACE",
  title: "My projects",
};

const marketingActions = (
  <>
    <StudioButton href="#studio">Open your studio</StudioButton>
    <StudioButton href="#examples" variant="text">
      Explore examples
    </StudioButton>
  </>
);

const studioActions = (
  <>
    <Button variant="secondary">Settings</Button>
    <Button>New project</Button>
  </>
);

function HeadingRole({ role }: { role: (typeof roles)[number] }) {
  const marketing = role === "cinematic" || role === "landing";
  const centered = role === "centered-page";
  const accented = marketing || role === "standard-accent";
  const roleHeading = {
    ...heading,
    accent: accented ? "Make it your own." : undefined,
    eyebrow: centered ? undefined : heading.eyebrow,
  };

  return (
    <PageHeading
      actions={marketing ? marketingActions : studioActions}
      breadcrumb={centered || marketing ? undefined : breadcrumb}
      heading={role === "off" ? undefined : roleHeading}
      role={role}
    />
  );
}

export const ApprovedRoles: Story = {
  render: () => (
    <div className="grid gap-xl">
      {[343, 760, 1120].map((width) => (
        <div className="grid w-full gap-xl" key={width} style={{ maxWidth: width }}>
          {roles.map((role) => (
            <HeadingRole key={role} role={role} />
          ))}
        </div>
      ))}
    </div>
  ),
};

export const CustomContent: Story = {
  args: {
    actions: <Button>Settings</Button>,
    breadcrumb,
    children: <p>Custom page content</p>,
    heading,
    role: "off",
  },
  play: async ({ canvas }) => {
    await expect(canvas.queryByRole("heading")).toBeNull();
    await expect(canvas.getByRole("button", { name: "Settings" })).toBeVisible();
    await expect(canvas.getByText("Custom page content")).toBeVisible();
  },
};
