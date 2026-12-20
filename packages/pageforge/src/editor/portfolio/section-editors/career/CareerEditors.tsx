"use client";
import {
  EducationFields,
  ExperienceFields,
  LanguageFields,
  ProjectFields,
} from "@mydevstudio/ui/portfolio/controls";

import type { PortfolioEditorProps } from "../../types";

const newId = () => crypto.randomUUID();
const today = () => new Date().toISOString().slice(0, 10);

export function ExperienceEditor({ profile, onChange }: PortfolioEditorProps) {
  return (
    <ExperienceFields
      create={() => ({
        achievements: [],
        company: "",
        companyUrl: "https://",
        end: null,
        id: newId(),
        position: "",
        start: today(),
      })}
      items={profile.experiences}
      onChange={(experiences) => onChange({ ...profile, experiences })}
      onRemove={(item) =>
        onChange({
          ...profile,
          experiences: profile.experiences.filter((row) => row.id !== item.id),
          projects: profile.projects.map((project) =>
            project.experienceId === item.id ? { ...project, experienceId: null } : project,
          ),
        })
      }
    />
  );
}
export function ProjectsEditor({ profile, onChange }: PortfolioEditorProps) {
  return (
    <ProjectFields
      create={() => ({
        company: "Personal",
        description: "",
        experienceId: null,
        id: newId(),
        name: "",
        public: true,
        skills: [],
        sourceUrl: null,
        url: null,
      })}
      experiences={profile.experiences}
      items={profile.projects}
      onChange={(projects) => onChange({ ...profile, projects })}
    />
  );
}
export function EducationEditor({ profile, onChange }: PortfolioEditorProps) {
  return (
    <EducationFields
      create={() => ({
        degree: "",
        end: today(),
        field: "",
        id: newId(),
        institution: "",
        start: today(),
        url: "https://",
      })}
      items={profile.education}
      onChange={(education) => onChange({ ...profile, education })}
    />
  );
}
export function LanguagesEditor({ profile, onChange }: PortfolioEditorProps) {
  return (
    <LanguageFields
      create={() => ({ id: newId(), language: "", proficiency: "" })}
      items={profile.languages}
      onChange={(languages) => onChange({ ...profile, languages })}
    />
  );
}
