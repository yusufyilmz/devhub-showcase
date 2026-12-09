import { useId } from "react";

import { Card } from "../../cards";
import { Chip } from "../../feedback/tag";
import { SectionHeading } from "../../typography";
import { SectionFrame } from "../section/section-frame";

export type JobTrackerLane = {
  status: "saved" | "applied" | "interview";
  label: string;
  jobs: readonly { id: string; title: string; company: string }[];
};

export type JobTrackerProps = {
  title: string;
  description?: string;
  /** The caller must enforce owner access before supplying private tracker lanes. */
  lanes: readonly JobTrackerLane[];
  emptyLaneLabel?: string;
};

const laneVariants = { applied: "subtle", interview: "gradient", saved: "outline" } as const;

export function JobTracker({
  title,
  description,
  lanes,
  emptyLaneLabel = "No jobs",
}: JobTrackerProps) {
  const headingId = useId();

  return (
    <SectionFrame
      className="@container bg-background text-foreground"
      labelledBy={headingId}
      sectionType="job-tracker"
    >
      <div className="mx-auto grid max-w-5xl min-w-0 gap-md px-md py-xl @min-[64rem]:px-xl">
        <SectionHeading description={description} id={headingId} level={2} title={title} />
        <div className="grid min-w-0 items-start gap-sm rounded-xl bg-card p-sm @min-[48rem]:grid-cols-3 @min-[48rem]:p-md">
          {lanes.map(({ jobs, label, status }) => (
            <section
              aria-labelledby={`${headingId}-${status}`}
              className="grid min-w-0 gap-xs rounded-lg bg-muted/50 p-sm"
              key={status}
            >
              <h3 className="m-0" id={`${headingId}-${status}`}>
                <Chip label={label} selected={false} />
              </h3>
              {jobs.length > 0 ? (
                <ul className="m-0 grid min-w-0 list-none gap-xs p-0">
                  {jobs.map(({ company, id, title: role }) => (
                    <li className="min-w-0" key={id}>
                      <Card
                        accent={status === "interview" ? { position: "left" } : undefined}
                        className="grid w-full min-w-0 gap-1 p-sm wrap-anywhere"
                        interaction="static"
                        layout="plain"
                        variant={laneVariants[status]}
                      >
                        <h4 className="m-0 font-semibold">{role}</h4>
                        <p className="m-0 text-sm text-muted-foreground">{company}</p>
                      </Card>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 text-sm text-muted-foreground">{emptyLaneLabel}</p>
              )}
            </section>
          ))}
        </div>
      </div>
    </SectionFrame>
  );
}
