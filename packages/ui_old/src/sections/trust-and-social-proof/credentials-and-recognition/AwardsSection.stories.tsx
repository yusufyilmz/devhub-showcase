import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { PortfolioStoryFrame } from "../../../storybook/portfolio-story-frame";
import { sectionStory } from "../../../storybook/section-story";
import { AwardsSection } from "./AwardsSection";

const meta = {
  args: sectionStory("awards"),
  component: AwardsSection,
  decorators: [
    (Story, context) => (
      <PortfolioStoryFrame fullBleed={context.parameters.pageCanvas === true}>
        <Story />
      </PortfolioStoryFrame>
    ),
  ],
  id: "ui-old-sections-awards-section",
  tags: ["autodocs"],
  title: "UI Old/Sections/Trust And Social Proof/Credentials And Recognition/Awards Section",
} satisfies Meta<typeof AwardsSection>;
export default meta;
type Story = StoryObj<typeof meta>;
export const Default: Story = {
  globals: { brand: "default", mode: "dark", theme: "platform" },
  play: async ({ canvas }) => {
    const region = canvas.getByRole("region", { name: "Awards and recognition" });
    const award = canvas.getByRole("listitem");
    const year = canvas.getByText("2025");
    const title = canvas.getByRole("heading", { name: "Community Design Prize" });
    await expect(award).toHaveTextContent("Recognized for the Atlas public research dashboard.");
    await expect(year.compareDocumentPosition(title)).toBe(Node.DOCUMENT_POSITION_FOLLOWING);
    const list = region.querySelector<HTMLElement>(".award-rows");
    if (!list) throw new Error("The awards list is missing its content container.");

    // The shared Storybook test project stubs CSS imports.
    if (getComputedStyle(list).containerType !== "inline-size") return;
    await expect(getComputedStyle(award).borderBlockStartWidth).toBe("1px");
    try {
      for (const [width, stack] of [
        [1312, false],
        [704, false],
        [335, true],
      ] as const) {
        list.style.width = `${width}px`;
        const titleBelowYear =
          title.getBoundingClientRect().top >= year.getBoundingClientRect().bottom;
        await expect(titleBelowYear, `Award date and title with ${width}px of content`).toBe(stack);
      }
    } finally {
      list.style.removeProperty("width");
    }
  },
};
export const Compact: Story = { args: sectionStory("awards", "compact") };

const certifications = [
  {
    body: "Example Design Academy",
    details: ["Credential ID · EXAMPLE-2025-014"],
    id: "design-certificate",
    period: "Issued · March 2025",
    title: "Accessible Product Design",
    url: "https://example.com/credentials/design",
    value: "Expires · March 2028",
  },
  {
    body: "Example Professional Register",
    details: ["License ID · EXAMPLE-0248"],
    id: "professional-license",
    period: "Issued · June 2024",
    title: "Professional Practice License",
    url: "https://example.com/credentials/license",
    value: "Renewal · June 2027",
  },
];

export const CertificationsAndLicenses: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: certifications,
      options: {
        description:
          "Professional learning and licenses, with links to their issuing organizations.",
        layout: "awards-certifications",
      },
      title: "Qualifications you can check",
    },
  },
  globals: { brand: "default", mode: "dark", theme: "platform" },
  parameters: { layout: "fullscreen", pageCanvas: true },
  play: async ({ canvas }) => {
    await expect(
      canvas.getByRole("region", { name: "Qualifications you can check" }),
    ).toHaveAttribute("data-section-layout", "awards-certifications");
    await expect(canvas.getByText("Example Professional Register")).toBeVisible();
    await expect(canvas.getByText("Issued · March 2025")).toBeVisible();
    await expect(canvas.getByText("Renewal · June 2027")).toBeVisible();
    await expect(canvas.getByText("Credential ID · EXAMPLE-2025-014")).toBeVisible();
    await expect(
      canvas.getByRole("link", { name: "Verify credential: Accessible Product Design" }),
    ).toHaveAttribute("href", "https://example.com/credentials/design");
  },
};

export const CertificationWithoutOptionalDetails: Story = {
  args: {
    section: {
      ...meta.args.section,
      items: [
        {
          body: "Example Design Academy",
          id: "basic",
          period: "Issued · March 2025",
          title: "Accessible Product Design",
          url: "",
        },
      ],
      options: { layout: "awards-certifications" },
      title: "Qualifications you can check",
    },
  },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Accessible Product Design" })).toBeVisible();
    await expect(canvas.getByText("Issued · March 2025")).toBeVisible();
    await expect(canvas.queryByRole("link")).not.toBeInTheDocument();
    await expect(
      canvas.queryByText("Follow a credential link to review the issuer’s record."),
    ).not.toBeInTheDocument();
  },
};

export const ListRenderer: Story = {
  args: { section: { ...meta.args.section, renderer: "list" } },
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("heading", { name: "Community Design Prize" })).toBeVisible();
    await expect(canvas.getByText("2025")).toBeVisible();
    await expect(canvas.queryByRole("listitem")).toBeNull();
  },
};
