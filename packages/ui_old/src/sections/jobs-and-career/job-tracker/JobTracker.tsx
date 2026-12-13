import { useId } from "react";

import { cn } from "cn";

import { Card } from "../../../cards";
import { Chip } from "../../../feedback/tag";
import { SectionHeading } from "../../../typography";
import { SectionFrame } from "../../section/section-frame";
import { isJobLink } from "../job-link";

export type JobTrackerLane = {
  status: "saved" | "applied" | "interview";
  label: string;
  jobs: readonly { id: string; title: string; company: string }[];
};

export type JobTrackerProps = {
  title: string;
  description?: string;
  eyebrow?: string;
  view?: {
    label: string;
    privateTracker: string;
    publishedListings: string;
    publishedListingsHref?: string;
  };
  /** The caller must enforce owner access before supplying private tracker lanes. */
  lanes: readonly JobTrackerLane[];
  emptyLaneLabel?: string;
};

const laneVariants = { applied: "subtle", interview: "gradient", saved: "outline" } as const;

export function JobTracker({
  title,
  description,
  eyebrow,
  view,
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
      <div className="mx-auto grid w-full max-w-[57.25rem] min-w-0 gap-md px-md py-lg">
        <SectionHeading
          description={description}
          eyebrow={eyebrow}
          id={headingId}
          level={2}
          title={title}
        />
        <div className="grid min-w-0 gap-sm rounded-lg border border-border bg-card p-md">
          {view && (
            <div className="grid gap-sm">
              <p className="m-0 text-sm font-medium">{view.label}</p>
              <div className="flex flex-wrap gap-2">
                <Chip label={view.privateTracker} selected />
                {view.publishedListingsHref && isJobLink(view.publishedListingsHref) ? (
                  <a href={view.publishedListingsHref}>
                    <Chip label={view.publishedListings} selected={false} />
                  </a>
                ) : (
                  <Chip label={view.publishedListings} selected={false} />
                )}
              </div>
            </div>
          )}
          <div className="grid min-w-0 items-start gap-md @min-[48rem]:grid-cols-3">
            {lanes.map(({ jobs, label, status }) => (
              <section
                aria-labelledby={`${headingId}-${status}`}
                className={cn(
                  "grid min-w-0 gap-2 rounded-lg p-sm",
                  status !== "applied" && "bg-muted/50",
                )}
                key={status}
              >
                <h3
                  className={cn(
                    "m-0 text-lg font-semibold",
                    status === "applied" && "text-primary",
                  )}
                  id={`${headingId}-${status}`}
                >
                  {label}
                </h3>
                {jobs.length > 0 ? (
                  <ul className="m-0 grid min-w-0 list-none gap-xs p-0">
                    {jobs.map(({ company, id, title: role }) => (
                      <li className="min-w-0" key={id}>
                        <Card
                          accent={status === "interview" ? { position: "left" } : undefined}
                          className="grid w-full min-w-0 gap-1 px-md py-sm wrap-anywhere"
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
      </div>
    </SectionFrame>
  );
}
