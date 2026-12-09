import { useId } from "react";

import { Separator } from "../../layout/separator";

type ResearchEntry = { id: string; title: string; details?: string; term?: string };

export type ResearchTeachingSectionProps = {
  id?: string;
  layout?: "projects-and-teaching" | "courses-by-term";
  projects?: readonly ResearchEntry[];
  courses?: readonly ResearchEntry[];
  projectsTitle?: string;
  teachingTitle?: string;
  office?: string;
};

function ResearchEntries({
  entries,
  showTerms,
}: {
  entries: readonly ResearchEntry[];
  showTerms?: boolean;
}) {
  return (
    // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
    <ul className="min-w-0 list-none p-0" role="list">
      {entries.map((entry) => (
        <li className="grid min-w-0 gap-xs pb-md" key={entry.id}>
          <Separator className="mb-s" />
          {showTerms && entry.term && <p className="text-sm text-muted-foreground">{entry.term}</p>}
          <h3 className="font-serif text-xl leading-snug font-semibold @min-[60rem]:text-2xl">
            {entry.title}
          </h3>
          {entry.details && (
            <p className="text-sm leading-relaxed text-muted-foreground">{entry.details}</p>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ResearchTeachingSection({
  id,
  layout = "projects-and-teaching",
  projects = [],
  courses = [],
  projectsTitle = "Current projects",
  teachingTitle = "Teaching",
  office,
}: ResearchTeachingSectionProps) {
  const headingId = useId();
  const termIndex = layout === "courses-by-term";
  if (termIndex && !courses.length && !office) return null;
  if (!termIndex && !projects.length && !courses.length) return null;
  return (
    <section
      className="@container min-w-0 bg-background text-foreground wrap-anywhere"
      data-section-layout={layout}
      data-section-type="research-teaching"
      id={id}
    >
      {termIndex ? (
        <div className="grid min-w-0 items-start gap-lg py-xl @min-[60rem]:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] @min-[60rem]:py-16">
          <header className="grid min-w-0 gap-s">
            <h2
              className="font-serif text-4xl leading-none font-normal @min-[60rem]:text-5xl"
              id={headingId}
            >
              {teachingTitle}
            </h2>
            {office && <p className="text-sm text-muted-foreground">{office}</p>}
          </header>
          <ResearchEntries entries={courses} showTerms />
        </div>
      ) : (
        <div className="grid min-w-0 gap-lg py-xl @min-[60rem]:grid-cols-[repeat(auto-fit,minmax(min(100%,26rem),1fr))] @min-[60rem]:gap-16 @min-[60rem]:py-16">
          {projects.length > 0 && (
            <section
              aria-labelledby={`${headingId}-projects`}
              className="grid min-w-0 content-start gap-s"
            >
              <h2
                className="font-serif text-3xl leading-tight font-normal @min-[60rem]:text-4xl"
                id={`${headingId}-projects`}
              >
                {projectsTitle}
              </h2>
              <ResearchEntries entries={projects} />
            </section>
          )}
          {courses.length > 0 && (
            <section
              aria-labelledby={`${headingId}-courses`}
              className="grid min-w-0 content-start gap-s"
            >
              <h2
                className="font-serif text-3xl leading-tight font-normal @min-[60rem]:text-4xl"
                id={`${headingId}-courses`}
              >
                {teachingTitle}
              </h2>
              <ResearchEntries entries={courses} />
            </section>
          )}
        </div>
      )}
    </section>
  );
}
