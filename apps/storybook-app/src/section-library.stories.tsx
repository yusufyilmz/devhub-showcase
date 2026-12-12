import type { Meta, StoryObj } from "@storybook/react-vite";
import { expect } from "storybook/test";

import { SectionHeading } from "@shared/ui_old/typography";

import { sectionLibrary } from "../.storybook/section-library";

type Category = (typeof sectionLibrary)[number];

const figma = (nodeId: string) =>
  `https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O/mydevstudio?node-id=${nodeId.replace(":", "-")}`;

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
      <a className={linkClass} href={figma(category.nodeId)} rel="noreferrer" target="_blank">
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
                href={figma(family.nodeId)}
                rel="noreferrer"
                target="_blank"
              >
                Figma
              </a>
              {family.stories?.map((story) => (
                <a
                  className={linkClass}
                  href={`./?path=/story/${story.storyId}`}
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
  id: "section-library",
  parameters: { layout: "fullscreen", pageCanvas: true },
} satisfies Meta<typeof CategoryOverview>;

export default meta;
type Story = StoryObj<typeof meta>;

export const StructureAndComposition: Story = {
  args: categoryArgs("StructureAndComposition"),
  name: "Overview",
};

export const ServicesAndPricing: Story = {
  args: categoryArgs("ServicesAndPricing"),
  name: "Overview",
};

export const IntroductionAndIdentity: Story = {
  args: categoryArgs("IntroductionAndIdentity"),
  name: "Overview",
};

export const PortfolioAndResume: Story = {
  args: categoryArgs("PortfolioAndResume"),
  name: "Overview",
  play: async ({ canvas }) => {
    await expect(canvas.getByRole("link", { name: /^Experience$/ })).toHaveAttribute(
      "href",
      "./?path=/story/ui-old-sections-experience--role-dossier",
    );
    await expect(
      canvas.getByRole("heading", { name: /^Project facts · Case study$/ }),
    ).toBeVisible();
  },
};

export const MediaAndEditorial: Story = {
  args: categoryArgs("MediaAndEditorial"),
  name: "Overview",
};

export const ContactAndConversion: Story = {
  args: categoryArgs("ContactAndConversion"),
  name: "Overview",
};

export const EducationAndLearning: Story = {
  args: categoryArgs("EducationAndLearning"),
  name: "Overview",
};

export const HelpAndReference: Story = {
  args: categoryArgs("HelpAndReference"),
  name: "Overview",
};

export const TasksAndProductivity: Story = {
  args: categoryArgs("TasksAndProductivity"),
  name: "Overview",
};

export const CommerceAndCatalogs: Story = {
  args: categoryArgs("CommerceAndCatalogs"),
  name: "Overview",
};

export const EventsAndBooking: Story = {
  args: categoryArgs("EventsAndBooking"),
  name: "Overview",
};

export const TrustAndSocialProof: Story = {
  args: categoryArgs("TrustAndSocialProof"),
  name: "Overview",
};

export const FitnessAndNutrition: Story = {
  args: categoryArgs("FitnessAndNutrition"),
  name: "Overview",
};

export const JobsAndCareer: Story = {
  args: categoryArgs("JobsAndCareer"),
  name: "Overview",
};

export const AssistantAndChat: Story = {
  args: categoryArgs("AssistantAndChat"),
  name: "Overview",
};
