import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { Button } from "../../actions/button";
import { StudioButton } from "../../actions/studio-button";
import { PageHeading } from "./PageHeading";

const meta = {
  component: PageHeading,
  title: "UI/Typography/Page Heading",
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

export const ApprovedRoles: Story = {
  render: () => (
    <div className="grid gap-xl">
      {[343, 760, 1120].map((width) => (
        <div className="grid w-full gap-xl" key={width} style={{ maxWidth: width }}>
          {roles.map((role) => (
            <PageHeading
              actions={
                role === "cinematic" || role === "landing" ? (
                  <>
                    <StudioButton href="#studio">Open your studio</StudioButton>
                    <StudioButton href="#examples" variant="text">
                      Explore examples
                    </StudioButton>
                  </>
                ) : (
                  <>
                    <Button variant="secondary">Settings</Button>
                    <Button>New project</Button>
                  </>
                )
              }
              breadcrumb={
                role === "centered-page" || role === "cinematic" || role === "landing"
                  ? undefined
                  : breadcrumb
              }
              heading={
                role === "off"
                  ? undefined
                  : {
                      ...heading,
                      accent: ["cinematic", "landing", "standard-accent"].includes(role)
                        ? "Make it your own."
                        : undefined,
                      eyebrow: role === "centered-page" ? undefined : heading.eyebrow,
                    }
              }
              key={role}
              role={role}
            />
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
