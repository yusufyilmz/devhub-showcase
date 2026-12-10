import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PageHeading } from "./PageHeading";

const meta = {
  component: PageHeading,
  parameters: { layout: "padded" },
  tags: ["autodocs"],
  title: "UI v2/Typography/PageHeading",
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
    <a href="#studio">Open your studio</a>
    <a href="#examples">Explore examples</a>
  </>
);

const studioActions = (
  <>
    <button type="button">Settings</button>
    <button type="button">New project</button>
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

export const Default: Story = { args: { breadcrumb, heading, role: "standard" } };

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
    actions: <button type="button">Settings</button>,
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
