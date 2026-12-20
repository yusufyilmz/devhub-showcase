import Link from "next/link";

import { RevealCard } from "../../cards/reveal-card";
import { Media as WorkMedia } from "../../displays/media";
import { getPortfolioCopy } from "../languages";
import { projectItemStyles } from "./projects-styles";
import type { ProjectItemOptions } from "./projects-types";
import { SkillItem } from "./SkillItem";

export function ProjectItem({ project, language = "en" }: ProjectItemOptions) {
  const text = getPortfolioCopy(language);
  return (
    <RevealCard
      brief={project.description}
      className={projectItemStyles.element1}
      details={
        <>
          <p className={projectItemStyles.element3}>{project.description}</p>
          <div className={projectItemStyles.element4}>
            {project.skills.map(
              (skill) => skill.name && <SkillItem key={skill.name} name={skill.name} />,
            )}
          </div>
          <div className={projectItemStyles.element5}>
            {project.link && (
              <Link
                className={projectItemStyles.element6}
                href={project.link}
                rel="noopener noreferrer"
                target="_blank"
              >
                {text.visitProject}
              </Link>
            )}
            {project.sourceUrl && (
              <Link
                className={projectItemStyles.element7}
                href={project.sourceUrl}
                rel="noopener noreferrer"
                target="_blank"
              >
                {text.sourceGithub}
              </Link>
            )}
          </div>
          {project.company && (
            <p className={projectItemStyles.element8}>
              {text.credit}{" "}
              <Link href={project.company.link} rel="noopener noreferrer" target="_blank">
                {project.company.name}
              </Link>
            </p>
          )}
        </>
      }
      heading={project.title}
      hints={{
        close: text.tapClose,
        hover: text.hoverDetails,
        keyboard: text.keyboardDetails,
        touch: text.tapDetails,
      }}
      media={
        project.imageUrl && (
          <WorkMedia
            className="rounded-none border-0 p-0 shadow-none"
            imageUrl={project.imageUrl}
            title={project.title}
          />
        )
      }
      mode={project.imageUrl ? "rich" : "standard"}
      subtitle={project.role}
    />
  );
}
