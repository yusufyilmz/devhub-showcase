"use client";

import { Checkbox } from "@mydevstudio/ui/checkbox";
import { Label as LibraryLabel } from "@mydevstudio/ui/label";

import { EditorField, LinesField, SelectField } from "../../PortfolioFields";
import { educationPlaceholders } from "../../sections/configured/education-placeholders";
import { CollectionEditor } from "../controls/CollectionEditor";
import { careerEditorsStyles } from "./styles";
import type { Props } from "./types";

const newId = () => crypto.randomUUID();
const today = () => new Date().toISOString().slice(0, 10);

export function ExperienceEditor({ profile, onChange }: Props) {
  return (
    <CollectionEditor
      collapsible
      create={() => ({
        achievements: [],
        company: "",
        companyUrl: "https://",
        end: null,
        id: newId(),
        position: "",
        start: today(),
      })}
      getSummary={(item) =>
        `${item.position} · ${item.start.slice(0, 7)} — ${item.end?.slice(0, 7) || "Present"}`
      }
      getTitle={(item) => item.company}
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
      render={(item, change) => (
        <>
          <EditorField
            label="Company"
            onChange={(company) => change({ ...item, company })}
            value={item.company}
          />
          <EditorField
            label="Company URL"
            onChange={(companyUrl) => change({ ...item, companyUrl })}
            type="url"
            value={item.companyUrl}
          />
          <EditorField
            label="Role"
            onChange={(position) => change({ ...item, position })}
            value={item.position}
          />
          <EditorField
            label="Start date"
            onChange={(start) => change({ ...item, start })}
            type="date"
            value={item.start}
          />
          <EditorField
            hint="Leave blank for your current role."
            label="End date"
            onChange={(end) => change({ ...item, end: end || null })}
            type="date"
            value={item.end ?? ""}
          />
          <LinesField
            label="Achievements"
            onChange={(achievements) => change({ ...item, achievements })}
            value={item.achievements}
          />
        </>
      )}
      title="Experience"
    />
  );
}
export function ProjectsEditor({ profile, onChange }: Props) {
  return (
    <CollectionEditor
      collapsible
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
      getSummary={(item) => item.company}
      getTitle={(item) => item.name}
      items={profile.projects}
      onChange={(projects) => onChange({ ...profile, projects })}
      render={(item, change) => (
        <>
          <EditorField
            label="Project name"
            onChange={(name) => change({ ...item, name })}
            value={item.name}
          />
          <EditorField
            label="Company or client"
            onChange={(company) => change({ ...item, company })}
            value={item.company}
          />
          <SelectField
            label="Related experience"
            onChange={(experienceId) => change({ ...item, experienceId: experienceId || null })}
            value={item.experienceId ?? ""}
          >
            <option value="">Personal / independent</option>
            {profile.experiences.map((exp) => (
              <option key={exp.id} value={exp.id}>
                {exp.company}
              </option>
            ))}
          </SelectField>
          <EditorField
            label="Live URL"
            onChange={(url) => change({ ...item, url: url || null })}
            type="url"
            value={item.url ?? ""}
          />
          <EditorField
            hint="Optional public image URL for the Designer layout. Use an image you have permission to share."
            label="Project cover image URL"
            onChange={(coverImage) => change({ ...item, coverImage: coverImage || null })}
            type="url"
            value={item.coverImage ?? ""}
          />
          <EditorField
            label="Source code URL"
            onChange={(sourceUrl) => change({ ...item, sourceUrl: sourceUrl || null })}
            type="url"
            value={item.sourceUrl ?? ""}
          />
          <EditorField
            label="Description"
            multiline
            onChange={(description) => change({ ...item, description })}
            value={item.description}
          />
          <LinesField
            label="Technologies"
            onChange={(skills) => change({ ...item, skills })}
            value={item.skills}
          />
          <LibraryLabel className={careerEditorsStyles.element1}>
            <Checkbox
              checked={item.public}
              onCheckedChange={(checked) => change({ ...item, public: checked === true })}
            />
            Show in the public projects section
          </LibraryLabel>
        </>
      )}
      title="Projects"
    />
  );
}
export function EducationEditor({ profile, onChange }: Props) {
  return (
    <CollectionEditor
      collapsible
      create={() => ({
        degree: "",
        end: today(),
        field: "",
        id: newId(),
        institution: "",
        start: today(),
        url: "https://",
      })}
      getSummary={(item) => [item.degree, item.field].filter((value) => value.trim()).join(" · ")}
      getTitle={(item) => item.institution}
      items={profile.education}
      onChange={(education) => onChange({ ...profile, education })}
      render={(item, change) => (
        <>
          <EditorField
            label="Institution"
            onChange={(institution) => change({ ...item, institution })}
            placeholder={educationPlaceholders.institution}
            value={item.institution}
          />
          <EditorField
            label="Institution URL"
            onChange={(url) => change({ ...item, url })}
            placeholder={educationPlaceholders.url}
            type="url"
            value={item.url === "https://" ? "" : item.url}
          />
          <EditorField
            label="Degree"
            onChange={(degree) => change({ ...item, degree })}
            placeholder={educationPlaceholders.degree}
            value={item.degree}
          />
          <EditorField
            label="Field of study"
            onChange={(field) => change({ ...item, field })}
            placeholder={educationPlaceholders.field}
            value={item.field}
          />
          <EditorField
            label="Start date"
            onChange={(start) => change({ ...item, start })}
            type="date"
            value={item.start}
          />
          <EditorField
            label="End date"
            onChange={(end) => change({ ...item, end })}
            type="date"
            value={item.end}
          />
        </>
      )}
      title="Education"
    />
  );
}
export function LanguagesEditor({ profile, onChange }: Props) {
  return (
    <CollectionEditor
      create={() => ({ id: newId(), language: "", proficiency: "" })}
      getTitle={(item) => item.language}
      items={profile.languages}
      onChange={(languages) => onChange({ ...profile, languages })}
      render={(item, change) => (
        <>
          <EditorField
            label="Language"
            onChange={(language) => change({ ...item, language })}
            value={item.language}
          />
          <EditorField
            label="Proficiency"
            onChange={(proficiency) => change({ ...item, proficiency })}
            value={item.proficiency}
          />
        </>
      )}
      title="Languages"
    />
  );
}
