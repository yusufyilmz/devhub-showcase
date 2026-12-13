import "./experience-folders.css";

import { formatPortfolioPeriod, getPortfolioCopy } from "@shared/types";

import { FolderStackItem } from "../../../../display/folder-stack/FolderStack";
import type { FolderStackEntry } from "../../../../display/folder-stack/types";
import { SkillItem } from "../../skills-and-expertise/skills-section/SkillItem";
import type { ExperienceProps } from "./types";

export function ExperienceItem({
  experience,
  active = true,
  direction = "vertical",
  index = 0,
  language = "en",
  onActivate,
  total = 1,
}: ExperienceProps) {
  return (
    <FolderStackItem
      active={active}
      direction={direction}
      entry={createExperienceFolder(experience, language)}
      index={index}
      onActivate={onActivate}
      total={total}
    />
  );
}

export function createExperienceFolder(
  experience: ExperienceProps["experience"],
  language: NonNullable<ExperienceProps["language"]>,
): FolderStackEntry {
  const companyName = experience.company?.name || experience.role;
  const period = formatPortfolioPeriod(experience.startedAt, experience.finishedAt, language);

  return {
    content: (
      <ExperienceDetails
        companyName={companyName}
        experience={experience}
        language={language}
        period={period}
      />
    ),
    id: experience.id,
    metadata: period,
    title: companyName,
  };
}

function ExperienceDetails({
  companyName,
  experience,
  language,
  period,
}: Pick<ExperienceProps, "experience" | "language"> & { companyName: string; period: string }) {
  const text = getPortfolioCopy(language);
  const skills = [
    ...new Set(
      experience.projects.flatMap((project) =>
        project.skills.map((skill) => skill.name).filter((name): name is string => Boolean(name)),
      ),
    ),
  ];

  return (
    <div className="experience-folder-body">
      <p className="experience-folder-role">{experience.role}</p>
      <p className="experience-folder-period">{period}</p>
      <div className="experience-folder-details">
        {experience.company?.link ? (
          <a
            className="experience-folder-link"
            href={experience.company.link}
            rel="noopener noreferrer"
            target="_blank"
          >
            {companyName}
          </a>
        ) : null}
        {experience.achievements.length > 0 ? (
          <ul>
            {experience.achievements.map((achievement) => (
              <li key={achievement}>{achievement}</li>
            ))}
          </ul>
        ) : null}
        {skills.length > 0 ? (
          <div className="experience-folder-skills">
            {skills.map((skill) => (
              <SkillItem key={skill} name={skill} />
            ))}
          </div>
        ) : null}
        {experience.projects.length > 0 ? (
          <div className="experience-folder-projects">
            <h4>{text.selectedProjects}</h4>
            {experience.projects.map((project) => (
              <div key={project.id}>
                <h5>{project.title}</h5>
                {project.description ? <p>{project.description}</p> : null}
              </div>
            ))}
          </div>
        ) : null}
      </div>
    </div>
  );
}
