"use client";

import type { CSSProperties } from "react";
import { useId } from "react";

import { formatPortfolioPeriod, getPortfolioCopy } from "@shared/config";

import { Button } from "../../buttons/button";
import { SkillItem } from "../skills-section/SkillItem";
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
  const text = getPortfolioCopy(language);
  const detailsId = useId();
  const companyName = experience.company?.name || experience.role;
  const period = formatPortfolioPeriod(experience.startedAt, experience.finishedAt, language);
  const skills = [
    ...new Set(
      experience.projects.flatMap((project) =>
        project.skills.map((skill) => skill.name).filter((name): name is string => Boolean(name)),
      ),
    ),
  ];
  const position = {
    "--folder-index": index,
    "--folder-layer": active ? total + 1 : index + 1,
  } as CSSProperties;

  return (
    <li
      className="experience-folder"
      data-active={active}
      data-direction={direction}
      style={position}
    >
      <article>
        <h3 className="experience-folder-tab">
          <Button
            aria-controls={detailsId}
            aria-expanded={active}
            aria-label={`${companyName} - ${period}`}
            onClick={onActivate}
            onFocus={onActivate}
            // Hover targets stay fixed: a tab never moves when selected,
            // so pointer-enter cannot retrigger from a shifting layout.
            onPointerEnter={(event) => {
              if (!active && (event.pointerType === "mouse" || event.pointerType === "pen")) {
                onActivate?.();
              }
            }}
            title={`${companyName} - ${period}`}
            type="button"
            variant="unstyled"
          >
            <span className="experience-folder-tab-name">{companyName}</span>
            <span aria-hidden="true" className="experience-folder-tab-separator">
              -
            </span>
            <span className="experience-folder-tab-date">{period}</span>
          </Button>
        </h3>
        <div className="experience-folder-sheet" id={detailsId}>
          {active ? (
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
          ) : null}
        </div>
      </article>
    </li>
  );
}
