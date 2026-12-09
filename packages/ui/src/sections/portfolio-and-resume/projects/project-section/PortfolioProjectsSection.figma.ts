// url=https://www.figma.com/design/KAr3jKpPrQdfRX4tJ2lR1O?node-id=435-6041
// source=packages/ui/src/sections/portfolio-and-resume/projects/project-section/ProjectsSection.tsx
// component=ProjectsSection

import figma from "figma";

const instance = figma.selectedInstance;
const { renderProp } = figma.helpers.react;
const layout =
  instance.getEnum("Layout", { "Featured project": "featured", "Project index": "index" }) ??
  "featured";
const selectedWork = instance.findInstance("Selected work");
const action = instance.findInstance("StudioButton · portfolio action");
const company = {
  created_at: "2025-06-01T12:00:00Z",
  id: "example-studio",
  link: "https://example.com",
  name: "Atlas Studio",
  updated_at: "2025-06-01T12:00:00Z",
};

function authoredText(name: string) {
  const layer = instance.findText(name);
  return layer?.type === "TEXT" ? layer.textContent : name;
}

const projects =
  layout === "index"
    ? ["MyDevStudio", "PageForge", "MyFitness"].map((name, index) => {
        const card = instance.findInstance(`Card · ${name}`);
        return {
          company,
          description:
            card?.type === "INSTANCE" && card.getBoolean("Show description")
              ? card.getString("Description")
              : "",
          id: `example-project-${index + 1}`,
          imageUrl: null,
          link: null,
          public: true,
          role:
            card?.type === "INSTANCE" && card.getBoolean("Show body") ? card.getString("Body") : "",
          skills: [],
          title: card?.type === "INSTANCE" ? card.getString("Title") : name,
        };
      })
    : [
        {
          company,
          description: authoredText("A searchable archive for a local design studio."),
          id: "example-project-1",
          imageUrl: "/examples/atlas-interface.svg",
          link: "https://example.com/archive",
          public: true,
          role: authoredText("Product designer"),
          skills: [],
          title: authoredText("The Atlas archive"),
        },
      ];

const title =
  layout === "index" && selectedWork?.type === "INSTANCE"
    ? selectedWork.getString("title")
    : authoredText("Projects");
const description =
  layout === "index" && selectedWork?.type === "INSTANCE"
    ? selectedWork.getBoolean("Show description")
      ? selectedWork.getString("description")
      : ""
    : authoredText("Selected public work");
const actionLabel = action?.type === "INSTANCE" ? action.getString("Label") : undefined;

export default {
  example: figma.code`<PortfolioProjects projects={${JSON.stringify(projects, null, 2)}}${renderProp("layout", layout)}${renderProp("title", title)}${renderProp("description", description)}${renderProp("projectActionLabel", actionLabel)} />`,
  id: "mydevstudio-built-in-portfolio-projects-section",
  imports: ['import { PortfolioProjects } from "@shared/ui/sections/portfolio-and-resume";'],
  metadata: { nestable: true },
};
