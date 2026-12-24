"use client";
import { CollectionEditor } from "../../../editors/portfolio-controls/CollectionEditor";
import { EditorField, LinesField } from "../../../editors/portfolio-controls/PortfolioFields";
import { fieldVisibilityStyles } from "../../../editors/portfolio-controls/styles";
import type { CollectionEditorProps } from "../../../editors/portfolio-controls/types";
import { Checkbox } from "../../../forms/checkbox";
import { Label } from "../../../forms/label";
import { SelectField, SelectItem } from "../../../forms/select";
import { educationPlaceholders } from "../../sections/education-placeholders";

type CareerFieldsProps<T extends { id: string }> = Pick<
  CollectionEditorProps<T>,
  "items" | "onChange" | "create" | "onRemove"
>;

export function ExperienceFields<
  T extends {
    id: string;
    company: string;
    companyUrl: string;
    position: string;
    start: string;
    end: string | null;
    achievements: string[];
  },
>(props: CareerFieldsProps<T>) {
  return (
    <CollectionEditor<T>
      collapsible
      {...props}
      getSummary={(item) =>
        `${item.position} · ${item.start.slice(0, 7)} — ${item.end?.slice(0, 7) || "Present"}`
      }
      getTitle={(item) => item.company}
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

export function ProjectFields<
  T extends {
    id: string;
    name: string;
    company: string;
    experienceId: string | null;
    url: string | null;
    coverImage?: string | null;
    sourceUrl: string | null;
    description: string;
    skills: string[];
    public: boolean;
  },
>({
  experiences,
  ...props
}: CareerFieldsProps<T> & { experiences: readonly { id: string; company: string }[] }) {
  return (
    <CollectionEditor<T>
      collapsible
      {...props}
      getSummary={(item) => item.company}
      getTitle={(item) => item.name}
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
            emptyLabel="Personal / independent"
            label="Related experience"
            onValueChange={(experienceId) =>
              change({ ...item, experienceId: experienceId || null })
            }
            value={item.experienceId ?? ""}
          >
            {experiences.map((exp) => (
              <SelectItem key={exp.id} value={exp.id}>
                {exp.company}
              </SelectItem>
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
          <Label className={`${fieldVisibilityStyles.checkbox} full-width col-span-full`}>
            <Checkbox
              checked={item.public}
              onCheckedChange={(checked) => change({ ...item, public: checked === true })}
            />
            Show in the public projects section
          </Label>
        </>
      )}
      title="Projects"
    />
  );
}

export function EducationFields<
  T extends {
    id: string;
    institution: string;
    url: string;
    degree: string;
    field: string;
    start: string;
    end: string;
  },
>(props: CareerFieldsProps<T>) {
  return (
    <CollectionEditor<T>
      collapsible
      {...props}
      getSummary={(item) => [item.degree, item.field].filter((value) => value.trim()).join(" · ")}
      getTitle={(item) => item.institution}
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

export function LanguageFields<T extends { id: string; language: string; proficiency: string }>(
  props: CareerFieldsProps<T>,
) {
  return (
    <CollectionEditor<T>
      {...props}
      getTitle={(item) => item.language}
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
