import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SectionHeading } from "@mydevstudio/ui/section-heading";

import { sectionLibrary } from "../../.storybook/section-library";
import { figmaNode, storyHref } from "../links";

type Category = (typeof sectionLibrary)[number];

const linkClass = "text-foreground underline underline-offset-4";

function CategoryOverview({ category }: { category: Category }) {
  const familyCount = category.families.length;
  const linkedCount = category.families.filter((family) => family.stories?.length).length;

  return (
    <main className="mx-auto max-w-5xl min-w-0 px-4 py-xl sm:px-lg">
      <SectionHeading id="section-library-heading" level={1} title={category.name} />
      <p className="mt-xs text-muted-foreground">
        {linkedCount} of {familyCount} Figma families have linked Storybook stories.
      </p>
      <a className={linkClass} href={figmaNode(category.nodeId)} rel="noreferrer" target="_blank">
        Open Figma category
      </a>
      <ul aria-label="Figma families" className="mt-lg grid gap-md p-0 md:grid-cols-2">
        {category.families.map((family) => (
          <li
            className="grid gap-xs rounded-lg border border-border bg-card p-md"
            key={family.nodeId}
          >
            <h2 className="m-0 text-base font-semibold">{family.name}</h2>
            <div className="flex flex-wrap gap-x-md gap-y-xs text-sm">
              <a
                aria-label={`Open ${family.name} in Figma`}
                className={linkClass}
                href={figmaNode(family.nodeId)}
                rel="noreferrer"
                target="_blank"
              >
                Figma
              </a>
              {family.stories?.map((story) => (
                <a
                  className={linkClass}
                  href={storyHref(story.storyId)}
                  key={story.storyId}
                  target="_top"
                >
                  {story.label}
                </a>
              )) ?? <span className="text-muted-foreground">No linked story</span>}
            </div>
          </li>
        ))}
      </ul>
    </main>
  );
}

function categoryArgs(overview: string) {
  const category = sectionLibrary.find((entry) => entry.overview === overview);
  if (!category) throw new Error(`Missing Section Library category for ${overview}`);
  return { category };
}

const meta = {
  component: CategoryOverview,
  parameters: { layout: "fullscreen", pageCanvas: true },
  title: "Storybook/Section Library",
} satisfies Meta<typeof CategoryOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StructureAndComposition: Story = {
  args: categoryArgs("StructureAndComposition"),
  name: "03.00 · Structure & Composition",
};

export const ServicesAndPricing: Story = {
  args: categoryArgs("ServicesAndPricing"),
  name: "03.01 · Services & Pricing",
};

export const IntroductionAndIdentity: Story = {
  args: categoryArgs("IntroductionAndIdentity"),
  name: "03.02 · Introduction & Identity",
};

export const PortfolioAndResume: Story = {
  args: categoryArgs("PortfolioAndResume"),
  name: "03.03 · Portfolio & Resume",
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /^Experience$/ })).toHaveAttribute(
      "href",
      "./?path=/story/pageforge-portfolio-section-examples--experience",
    );
    await expect(
      canvas.getByRole("heading", { name: /^Project facts · Case study$/ }),
    ).toBeVisible();
  },
};

export const MediaAndEditorial: Story = {
  args: categoryArgs("MediaAndEditorial"),
  name: "03.04 · Media & Editorial",
};

export const ContactAndConversion: Story = {
  args: categoryArgs("ContactAndConversion"),
  name: "03.05 · Contact & Conversion",
};

export const EducationAndLearning: Story = {
  args: categoryArgs("EducationAndLearning"),
  name: "03.06 · Education & Learning",
};

export const HelpAndReference: Story = {
  args: categoryArgs("HelpAndReference"),
  name: "03.07 · Help & Reference",
};

export const TasksAndProductivity: Story = {
  args: categoryArgs("TasksAndProductivity"),
  name: "03.08 · Tasks & Productivity",
};

export const CommerceAndCatalogs: Story = {
  args: categoryArgs("CommerceAndCatalogs"),
  name: "03.09 · Commerce & Catalogs",
};

export const EventsAndBooking: Story = {
  args: categoryArgs("EventsAndBooking"),
  name: "03.10 · Events & Booking",
};

export const TrustAndSocialProof: Story = {
  args: categoryArgs("TrustAndSocialProof"),
  name: "03.11 · Trust & Social Proof",
};

export const FitnessAndNutrition: Story = {
  args: categoryArgs("FitnessAndNutrition"),
  name: "03.12 · Fitness & Nutrition",
};

export const JobsAndCareer: Story = {
  args: categoryArgs("JobsAndCareer"),
  name: "03.13 · Jobs & Career",
};

export const AssistantAndChat: Story = {
  args: categoryArgs("AssistantAndChat"),
  name: "03.14 · Assistant & Chat",
};
