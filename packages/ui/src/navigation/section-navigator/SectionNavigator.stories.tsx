import { useId, useMemo, useState } from "react";

import type { Meta, StoryObj } from "@storybook/react-vite";

import { VariantGallery } from "../../story-helpers/VariantGallery";
import { SectionNavigator } from "./SectionNavigator";

const meta = {
  component: SectionNavigator,
  parameters: { layout: "fullscreen" },
  title: "UI/Navigation/Section Navigator",
} satisfies Meta<typeof SectionNavigator>;
export default meta;
export const Automatic: StoryObj<typeof meta> = {
  render: () => (
    <main>
      {["Introduction", "Work", "Contact"].map((title) => (
        <section key={title} style={{ minHeight: "80vh", padding: 60 }}>
          <h2>{title}</h2>
          <p>Explore this section from the page rail.</p>
        </section>
      ))}
      <SectionNavigator />
    </main>
  ),
};

export const ExplicitTargets: StoryObj<typeof meta> = {
  render: () => (
    <main>
      <section className="min-h-[65vh] p-8" id="work">
        <h2>Selected work</h2>
      </section>
      <section className="min-h-[65vh] p-8" id="contact">
        <h2>Contact</h2>
      </section>
      <SectionNavigator
        sections={[
          { description: "Recent design and code projects", id: "work", title: "Selected work" },
          { description: "How to get in touch", id: "contact", title: "Contact" },
        ]}
      />
    </main>
  ),
};

export const SingleSection: StoryObj<typeof meta> = {
  render: () => (
    <main>
      <section id="introduction">
        <h2>Introduction</h2>
      </section>
      <SectionNavigator sections={[{ id: "introduction", title: "Introduction" }]} />
    </main>
  ),
};

type Story = StoryObj<typeof meta>;

function NavigatorExample() {
  const [mode, setMode] = useState("automatic");
  const prefix = useId();
  const sections = useMemo(
    () => [
      {
        description: "An overview of the portfolio.",
        id: `${prefix}-intro`,
        title: "Introduction",
      },
      {
        description: "Recent design and code projects.",
        id: `${prefix}-work`,
        title: "Selected work",
      },
      { description: "How to get in touch.", id: `${prefix}-contact`, title: "Contact" },
    ],
    [prefix],
  );

  return (
    <>
      <label className="flex items-center gap-s text-sm">
        Section source
        <select
          className="rounded-md border border-border bg-background px-2 py-1 text-foreground"
          onChange={(event) => setMode(event.target.value)}
          value={mode}
        >
          <option value="automatic">Automatic discovery</option>
          <option value="explicit">Explicit targets</option>
          <option value="single">Single section</option>
        </select>
      </label>
      <main className="pt-md">
        {sections.slice(0, mode === "single" ? 1 : sections.length).map((section) => (
          <section
            className="min-h-[65vh] border-t border-border py-md pr-12"
            id={section.id}
            key={section.id}
          >
            <h2 className="font-semibold">{section.title}</h2>
            <p>{section.description}</p>
          </section>
        ))}
        <SectionNavigator
          sections={
            mode === "automatic" ? undefined : mode === "single" ? sections.slice(0, 1) : sections
          }
        />
      </main>
    </>
  );
}

export const AllVariants: Story = {
  parameters: { layout: "padded" },
  render: () => (
    <VariantGallery
      variants={[["Page section navigation", <NavigatorExample key="page-section-navigation" />]]}
      wide
    />
  ),
};
