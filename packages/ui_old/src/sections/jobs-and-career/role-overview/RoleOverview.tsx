import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../actions/studio-button";
import { Badge } from "../../../core/badge";
import { Separator } from "../../../layout/separator";
import { SectionHeading } from "../../../typography";
import { DetailFact, type DetailFactEntry } from "../../detail-fact/DetailFact";
import { isJobLink } from "../job-link";

export type JobApplication =
  | { state: "open"; label: string; action?: { href: string; label: string } }
  | { state: "closed"; label: string };

export type RoleOverviewProps = {
  title: string;
  company?: string;
  description?: string;
  metadata?: readonly string[];
  facts?: readonly DetailFactEntry[];
  application?: JobApplication;
  headingId?: string;
  headingLevel?: 1 | 2 | 3;
};

export function JobApplicationPanel({ application }: { application: JobApplication }) {
  return (
    <div className="grid min-w-0 justify-items-start gap-sm">
      <Badge className="max-w-full whitespace-normal wrap-anywhere" variant="outline">
        {application.label}
      </Badge>
      {application.state === "open" && application.action && safeLink(application.action.href) && (
        <StudioButton
          className="h-auto max-w-full whitespace-normal text-start wrap-anywhere"
          href={application.action.href}
        >
          {application.action.label}
        </StudioButton>
      )}
    </div>
  );
}

export function RoleOverview({
  application,
  company,
  description,
  facts,
  headingId,
  headingLevel = 2,
  metadata = [],
  title,
}: RoleOverviewProps) {
  const defaultHeadingId = useId();
  const details = [company, ...metadata].filter(Boolean).join(" · ");

  if (facts) {
    const Heading = `h${headingLevel}` as const;
    const action = application?.state === "open" ? application.action : undefined;
    return (
      <header className="@container mx-auto w-full max-w-[65rem] min-w-0" data-slot="role-overview">
        <div className="grid gap-6 @min-[40rem]:gap-8">
          <div className="flex flex-col items-start gap-4 @min-[40rem]:flex-row @min-[40rem]:items-center @min-[40rem]:justify-between @min-[40rem]:gap-8">
            <div className="grid min-w-0 gap-3 wrap-anywhere">
              {details && <p className="m-0 text-sm font-medium text-primary">{details}</p>}
              <Heading
                className="m-0 text-[1.875rem] leading-[1.17] font-semibold tracking-[-0.03em] @min-[40rem]:text-[clamp(2rem,6.3cqi,3.625rem)] @min-[40rem]:leading-[1.07]"
                id={headingId ?? defaultHeadingId}
              >
                {title}
              </Heading>
              {description && (
                <p className="m-0 text-base leading-normal text-muted-foreground @min-[40rem]:text-lg">
                  {description}
                </p>
              )}
            </div>
            {action && isJobLink(action.href) && (
              <StudioButton className="shrink-0" href={action.href}>
                {action.label}
              </StudioButton>
            )}
            {application && !action && <JobApplicationPanel application={application} />}
          </div>
          {facts.length > 0 && (
            <>
              <Separator />
              <dl className="m-0 grid min-w-0 grid-cols-2 gap-4 @min-[40rem]:grid-cols-[repeat(auto-fit,9rem)] @min-[40rem]:gap-6">
                {facts.map(({ id, label, value }) => (
                  <DetailFact key={id} label={label} value={value} />
                ))}
              </dl>
            </>
          )}
        </div>
      </header>
    );
  }
  return (
    <header className="grid min-w-0 gap-md" data-slot="role-overview">
      <SectionHeading
        description={description}
        eyebrow={details || undefined}
        id={headingId ?? defaultHeadingId}
        level={headingLevel}
        title={title}
      />
      {application && <JobApplicationPanel application={application} />}
    </header>
  );
}
