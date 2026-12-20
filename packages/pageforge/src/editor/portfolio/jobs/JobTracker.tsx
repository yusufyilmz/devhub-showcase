import { useId } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { Badge } from "@mydevstudio/ui/badge";
import { Button } from "@mydevstudio/ui/button";
import { Card } from "@mydevstudio/ui/card";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

import type { JobsData, RunJobAction } from "./types";

const lanes = [
  { action: "markApplied", key: "saved", next: "applied", surface: "outline" },
  { action: "markInterview", key: "applied", next: "interview", surface: "subtle" },
  { action: null, key: "interview", next: null, surface: "gradient" },
] as const;

type Props = {
  data: Pick<JobsData, "applications" | "jobs">;
  busy: boolean;
  statuses: readonly string[];
  run: RunJobAction;
};

function trackerRows({ jobs, applications }: Props["data"]) {
  const advanced = new Set(
    applications
      .filter(({ status }) => status !== "preparing" && status !== "opened")
      .map(({ id }) => id),
  );
  return {
    applied: applications.filter((row) => row.status === "applied"),
    interview: applications.filter((row) => row.status === "interview"),
    saved: jobs.filter((job) => job.state === "saved" && !advanced.has(job.id)),
  };
}

export function JobTracker({ data, busy, statuses, run }: Props) {
  const id = useId();
  const text = useMessages().studio.jobTracker;
  const groups = trackerRows(data);
  return (
    <section
      aria-labelledby={id}
      className="@container grid min-w-0 gap-md"
      data-slot="job-tracker"
    >
      <SectionHeading description={text.note} id={id} level={2} title={text.title} />
      <div className="grid min-w-0 items-start gap-sm @min-[44rem]:grid-cols-3">
        {lanes.map(({ key, surface, next, action }) => {
          const rows = groups[key];
          return (
            <section
              aria-labelledby={id + key}
              className="grid min-w-0 gap-sm rounded-xl bg-muted/50 p-sm"
              key={key}
            >
              <h3
                className="flex items-center justify-between gap-xs text-sm font-semibold"
                id={id + key}
              >
                {text[key]} <Badge variant="outline">{rows.length}</Badge>
              </h3>
              {rows.length ? (
                <ul className="m-0 grid min-w-0 list-none gap-sm p-0">
                  {rows.map(({ id: jobId, listing }) => (
                    <li className="min-w-0" key={jobId}>
                      <Card
                        accent={key === "interview" ? "left" : "off"}
                        className="grid min-w-0 gap-xs p-md wrap-anywhere"
                        layout="plain"
                        type={surface}
                      >
                        <h4 className="m-0 font-semibold">{listing.title}</h4>
                        <p className="m-0 text-sm text-muted-foreground">{listing.company}</p>
                        {next && statuses.includes(next) && (
                          <Button
                            className="mt-xs max-w-full justify-self-start whitespace-normal"
                            disabled={busy}
                            onClick={() => run({ action: "application", id: jobId, status: next })}
                            size="sm"
                            type="button"
                            variant="outline"
                          >
                            {text[action]}
                          </Button>
                        )}
                      </Card>
                    </li>
                  ))}
                </ul>
              ) : (
                <p className="m-0 text-sm text-muted-foreground">{text.empty}</p>
              )}
            </section>
          );
        })}
      </div>
    </section>
  );
}
