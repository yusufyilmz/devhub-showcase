import type React from "react";

import { ArrowUpRight } from "lucide-react";

import { Button as StudioButton } from "../../actions/button";
import { Card } from "../../cards/card";
import { Media as WorkMedia } from "../../displays/media";
import { PortfolioSection as Section } from "../../sections/core/PortfolioSection";
import { cn } from "../../styles/cn";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { getPortfolioCopy } from "../languages";
import { ProjectItem } from "./ProjectItem";
import type { ProjectsSectionProps } from "./projects-types";
import type { PortfolioProject } from "./types";

function FeaturedProject({
  project,
  actionLabel,
}: {
  project: PortfolioProject;
  actionLabel: string;
}) {
  return (
    <Card
      className="mb-md overflow-hidden rounded-xl border-border/75"
      interaction="static"
      layout="plain"
    >
      <div className={cn("grid min-w-0", project.imageUrl && "@min-[60rem]:grid-cols-2")}>
        {project.imageUrl && (
          <div className="min-w-0 [&_img]:aspect-video [&_img]:rounded-none [&_img]:object-cover">
            <WorkMedia imageUrl={project.imageUrl} title={project.title} />
          </div>
        )}
        <div className="grid min-w-0 content-start justify-items-start gap-s p-md wrap-anywhere @lg:p-lg">
          <h3 className="m-0 text-2xl font-semibold tracking-tight @lg:text-3xl">
            {project.title}
          </h3>
          {project.role && <p className="m-0 text-sm text-muted-foreground">{project.role}</p>}
          {project.description && (
            <p className="m-0 text-sm leading-relaxed text-muted-foreground">
              {project.description}
            </p>
          )}
          {project.link && isWebLink(project.link) && (
            <StudioButton
              endIcon={<ArrowUpRight aria-hidden="true" />}
              href={project.link}
              rel="noopener noreferrer"
              target="_blank"
            >
              {actionLabel}
            </StudioButton>
          )}
        </div>
      </div>
    </Card>
  );
}

function ProjectIndex({ projects }: Pick<ProjectsSectionProps, "projects">) {
  return (
    <ul className="m-0 grid min-w-0 list-none items-start gap-s p-0 @min-[60rem]:grid-cols-3">
      {projects.map(({ id, link, title, description, role }) => (
        <Card asChild interaction="static" key={id} layout="plain">
          <li className="grid min-w-0 gap-xs border-border/75 p-sm wrap-anywhere">
            <h3 className="m-0 text-base font-semibold">
              {link && isWebLink(link) ? (
                <a className="hover:underline focus-visible:underline" href={link}>
                  {title}
                </a>
              ) : (
                title
              )}
            </h3>
            {description && <p className="m-0 text-sm text-muted-foreground">{description}</p>}
            {role && <p className="m-0 text-sm">{role}</p>}
          </li>
        </Card>
      ))}
    </ul>
  );
}

export const ProjectsSection: React.FC<ProjectsSectionProps> = ({
  description,
  layout,
  projectActionLabel,
  projects = [],
  language = "en",
  title,
}) => {
  const text = getPortfolioCopy(language);
  const [featured, ...otherProjects] = projects;
  const remaining = layout === "featured" ? otherProjects : projects;
  return (
    <Section
      className="@container"
      eyebrow=""
      sectionId="projects"
      subtitle={description ?? text.projectsSubtitle}
      title={title ?? text.projects}
    >
      {layout === "featured" && featured && (
        <FeaturedProject actionLabel={projectActionLabel ?? text.viewProject} project={featured} />
      )}
      {layout === "index" ? (
        <ProjectIndex projects={projects} />
      ) : (
        <ul className="m-0 grid min-w-0 list-none items-start gap-lg p-0 @2xl:grid-cols-2">
          {remaining.map((project) => (
            <li className="min-w-0 only:col-span-full only:max-w-3xl" key={project.id}>
              <ProjectItem language={language} project={project} />
            </li>
          ))}
        </ul>
      )}
    </Section>
  );
};
