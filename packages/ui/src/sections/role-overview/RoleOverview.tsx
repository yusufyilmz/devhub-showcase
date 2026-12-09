import { useId } from "react";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../actions/studio-button";
import { Badge } from "../../core/badge";
import { SectionHeading } from "../../typography";

export type JobApplication =
  | { state: "open"; label: string; action?: { href: string; label: string } }
  | { state: "closed"; label: string };

export type RoleOverviewProps = {
  title: string;
  company?: string;
  description?: string;
  metadata?: readonly string[];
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
  headingId,
  headingLevel = 2,
  metadata = [],
  title,
}: RoleOverviewProps) {
  const defaultHeadingId = useId();
  const details = [company, ...metadata].filter(Boolean).join(" · ");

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
