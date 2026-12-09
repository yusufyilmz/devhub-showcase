import { useId } from "react";

import { cn } from "cn";

import { Card } from "../../../cards";
import { Separator } from "../../../layout/separator";
import { DetailFact, type DetailFactEntry } from "../../detail-fact/DetailFact";
import { SectionFrame } from "../../section/section-frame";
import {
  type JobApplication,
  JobApplicationPanel,
  RoleOverview,
  type RoleOverviewProps,
} from "../role-overview/RoleOverview";

export type JobDetailProps = {
  /** The caller supplies only employer information cleared for public display. */
  role: Omit<RoleOverviewProps, "application" | "headingId" | "headingLevel">;
  facts?: readonly DetailFactEntry[];
  factsTitle?: string;
  hideFactsTitle?: boolean;
  applicationNote?: string;
  application?: JobApplication;
  groups: readonly {
    id: string;
    title: string;
    paragraphs?: readonly { id: string; text: string }[];
    items?: readonly { id: string; text: string }[];
  }[];
};

export function JobDetail({
  role,
  facts = [],
  factsTitle = "Job facts",
  hideFactsTitle,
  applicationNote,
  application,
  groups,
}: JobDetailProps) {
  const headingId = useId();
  const factsId = `${headingId}-facts`;
  const hasPanel = facts.length > 0 || application;

  return (
    <SectionFrame
      className="@container bg-background text-foreground"
      labelledBy={headingId}
      sectionType="job-detail"
    >
      <div className="mx-auto grid max-w-6xl min-w-0 gap-lg px-md py-xl @min-[64rem]:px-xl">
        <RoleOverview {...role} headingId={headingId} />
        <div
          className={cn(
            "grid min-w-0 items-start gap-lg",
            hasPanel && groups.length > 0 && "@min-[48rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)]",
          )}
        >
          {hasPanel && (
            <aside
              aria-labelledby={factsId}
              className={cn(
                "min-w-0",
                groups.length > 0 && "@min-[48rem]:col-start-2 @min-[48rem]:row-start-1",
              )}
            >
              <Card
                className="grid min-w-0 gap-md p-md"
                interaction="static"
                layout="plain"
                variant="outline"
              >
                <h3
                  className={hideFactsTitle ? "sr-only" : "m-0 text-lg font-semibold wrap-anywhere"}
                  id={factsId}
                >
                  {factsTitle}
                </h3>
                {facts.length > 0 && (
                  <dl className="m-0 grid min-w-0 gap-sm">
                    {facts.map(({ id, label, value }) => (
                      <DetailFact key={id} label={label} value={value} />
                    ))}
                  </dl>
                )}
                {facts.length > 0 && application && <Separator />}
                {application && <JobApplicationPanel application={application} />}
                {applicationNote && (
                  <p className="text-sm text-muted-foreground">{applicationNote}</p>
                )}
              </Card>
            </aside>
          )}
          {groups.length > 0 && (
            <div className="grid min-w-0 gap-md @min-[48rem]:col-start-1 @min-[48rem]:row-start-1">
              {groups.map(({ id, title, paragraphs, items }) => (
                <div className="grid min-w-0 gap-sm wrap-anywhere" key={id}>
                  <h3 className="m-0 text-xl font-semibold">{title}</h3>
                  {paragraphs?.map(({ id: paragraphId, text }) => (
                    <p className="m-0 leading-relaxed text-muted-foreground" key={paragraphId}>
                      {text}
                    </p>
                  ))}
                  {items && items.length > 0 && (
                    <ul className="m-0 grid list-disc gap-xs ps-md text-muted-foreground">
                      {items.map(({ id: itemId, text }) => (
                        <li key={itemId}>{text}</li>
                      ))}
                    </ul>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </SectionFrame>
  );
}
