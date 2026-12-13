import { useId } from "react";

import { Entry, type EntryProps } from "./Entry";

type ResearchEntry = EntryProps & { id: string };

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
    <ul
      className={
        showTerms
          ? "m-0 grid min-w-0 list-none gap-[18px] p-0 @min-[60rem]:gap-6"
          : "m-0 grid min-w-0 list-none gap-[14px] p-0"
      }
      // biome-ignore lint/a11y/noRedundantRoles: Keep list semantics in Safari when markers are hidden.
      role="list"
    >
      {entries.map((entry) => (
        <li key={entry.id}>
          <Entry
            details={entry.details}
            showTerm={entry.showTerm ?? Boolean(showTerms)}
            term={entry.term}
            title={entry.title}
          />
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
        <div className="grid min-w-0 items-start gap-8 px-5 py-10 @min-[60rem]:grid-cols-[minmax(0,5fr)_minmax(0,12fr)] @min-[60rem]:gap-[72px] @min-[60rem]:px-20 @min-[60rem]:py-[76px]">
          <header className="grid min-w-0 gap-3">
            <h2
              className="m-0 font-serif text-[40px] leading-[46px] font-normal @min-[60rem]:text-[56px] @min-[60rem]:leading-[62px]"
              id={headingId}
            >
              {teachingTitle}
            </h2>
            {office && <p className="m-0 text-[15px] leading-6 text-muted-foreground">{office}</p>}
          </header>
          <ResearchEntries entries={courses} showTerms />
        </div>
      ) : (
        <div className="grid min-w-0 gap-8 px-5 py-10 @min-[60rem]:grid-cols-[repeat(auto-fit,minmax(min(100%,24rem),1fr))] @min-[60rem]:gap-[72px] @min-[60rem]:px-20 @min-[60rem]:py-[76px]">
          {projects.length > 0 && (
            <section
              aria-labelledby={`${headingId}-projects`}
              className="grid min-w-0 content-start gap-[14px]"
            >
              <h2
                className="m-0 font-serif text-[30px] leading-9 font-normal @min-[60rem]:text-[38px] @min-[60rem]:leading-[46px]"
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
              className="grid min-w-0 content-start gap-[14px]"
            >
              <h2
                className="m-0 font-serif text-[30px] leading-9 font-normal @min-[60rem]:text-[38px] @min-[60rem]:leading-[46px]"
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
