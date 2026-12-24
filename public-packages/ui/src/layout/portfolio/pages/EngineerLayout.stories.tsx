import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { StoryGallery } from "../../../__mocks__/StoryGallery";
import { getPortfolioCopy } from "../../../portfolio/languages";
import { EngineerLayout } from "./EngineerLayout";

const labels = getPortfolioCopy();
const meta = {
  args: {
    children: (
      <section id="projects">
        <h2>Community projects</h2>
        <p>An accessible events directory for local libraries.</p>
      </section>
    ),
    cta: { href: "/login", label: labels.createCv },
    labels,
    links: [{ href: "#projects", label: labels.projects }],
    profile: {
      email: "alex@example.test",
      github: "",
      linkedin: "",
      name: "Alex Morgan",
      website: "",
    },
    summary: (
      <h1 className="p-lg" id="summary">
        Alex Morgan
      </h1>
    ),
  },
  component: EngineerLayout,
  parameters: { layout: "fullscreen" },
  tags: ["autodocs"],
  title: "UI/Layout/Portfolio/Pages/Engineer Layout",
} satisfies Meta<typeof EngineerLayout>;
export default meta;
type Story = StoryObj<typeof meta>;

export const Default: Story = {
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: "Alex Morgan" })).toHaveAttribute(
      "href",
      "#summary",
    );
    await expect(canvas.getByRole("heading", { name: "Community projects" })).toBeVisible();
  },
};
export const Featured: Story = {
  args: {
    featured: true,
    ownerLink: <a href="/studio">Edit profile</a>,
    scrollSectionIds: ["summary", "projects"],
  },
};

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => <StoryGallery stories={{ Default, default: meta, Featured }} wide />,
};
