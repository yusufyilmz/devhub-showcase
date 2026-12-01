import type React from "react";

import { getPortfolioCopy } from "@shared/config";

import { Section } from "../../layout";
import { ProjectItem } from "./ProjectItem";
import type { ProjectsSectionProps } from "./types";

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  projects = [],
  language = "en",
}) => {
  const text = getPortfolioCopy(language);
  return (
    <Section
      className="@container"
      eyebrow=""
      sectionId="projects"
      subtitle={text.projectsSubtitle}
      title={text.projects}
    >
      <ul className="m-0 grid min-w-0 list-none items-start gap-lg p-0 @2xl:grid-cols-2">
        {projects.map((project) => (
          <li className="min-w-0 only:col-span-full only:max-w-3xl" key={project.id}>
            <ProjectItem language={language} project={project} />
          </li>
        ))}
      </ul>
    </Section>
  );
};
