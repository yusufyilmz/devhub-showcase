"use client";

import { useId, useState } from "react";

import { cn } from "cn";

import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../../actions/studio-button";
import { Badge } from "../../../../core/badge";
import { Chip } from "../../../../feedback/tag";
import { SectionHeading } from "../../../../typography";
import { SectionFrame } from "../../../section/section-frame";

export type PublicJobListing = {
  id: string;
  title: string;
  company: string;
  metadata?: readonly string[];
  summary?: string;
  filterIds?: readonly string[];
  application:
    | { state: "open"; action?: { href: string; label: string } }
    | { state: "closed"; label: string };
};

export type JobListingsPublicProps = {
  title: string;
  description?: string;
  /** Supply only listings approved for public display. */
  listings: readonly PublicJobListing[];
  filters?: readonly { id: string; label: string }[];
  allLabel?: string;
  filtersLabel?: string;
  emptyLabel?: string;
  layout?: "role-cards" | "compact-index";
};

export function JobListingsPublic({
  title,
  description,
  listings,
  filters = [],
  allLabel = "All roles",
  filtersLabel = "Filter jobs",
  emptyLabel = "No matching roles.",
  layout = "role-cards",
}: JobListingsPublicProps) {
  const headingId = useId();
  const [pickedFilter, setPickedFilter] = useState<string | null>(null);
  const activeFilter = filters.some(({ id }) => id === pickedFilter) ? pickedFilter : null;
  const visible = activeFilter
    ? listings.filter(({ filterIds }) => filterIds?.includes(activeFilter))
    : listings;
  const compact = layout === "compact-index";

  return (
    <SectionFrame
      className="@container bg-background text-foreground"
      labelledBy={headingId}
      layout={layout}
      sectionType="public-job-listings"
    >
      <div className="mx-auto grid max-w-5xl min-w-0 gap-md px-md py-xl @min-[64rem]:px-xl">
        <SectionHeading description={description} id={headingId} level={2} title={title} />
        {filters.length > 0 && (
          <fieldset className="m-0 flex min-w-0 flex-wrap gap-xs border-0 p-0">
            <legend className="sr-only">{filtersLabel}</legend>
            <Chip label={allLabel} onClick={() => setPickedFilter(null)} selected={!activeFilter} />
            {filters.map(({ id, label }) => (
              <Chip
                key={id}
                label={label}
                onClick={() => setPickedFilter(id)}
                selected={activeFilter === id}
              />
            ))}
          </fieldset>
        )}
        {visible.length > 0 ? (
          <ul
            className={cn(
              "m-0 grid min-w-0 list-none gap-sm p-0",
              !compact && "@min-[42rem]:grid-cols-2",
            )}
          >
            {visible.map(({ application, company, id, metadata, summary, title: role }) => (
              <li
                className={cn(
                  "grid min-w-0 justify-items-start gap-sm rounded-lg border border-border bg-card p-md",
                  compact &&
                    "@min-[42rem]:grid-cols-[minmax(0,1fr)_auto] @min-[42rem]:items-center",
                )}
                key={id}
              >
                <div className="grid min-w-0 gap-xs wrap-anywhere">
                  <h3 className="m-0 text-lg font-semibold">{role}</h3>
                  <p className="m-0 text-sm text-muted-foreground">
                    {[company, ...(metadata ?? [])].join(" · ")}
                  </p>
                  {!compact && summary && <p className="m-0 text-sm leading-relaxed">{summary}</p>}
                </div>
                {application.state === "closed" ? (
                  <Badge variant="outline">{application.label}</Badge>
                ) : application.action && safeLink(application.action.href) ? (
                  <StudioButton
                    aria-label={`${application.action.label} · ${role}`}
                    className="h-auto max-w-full whitespace-normal text-start wrap-anywhere"
                    href={application.action.href}
                    size="sm"
                  >
                    {application.action.label}
                  </StudioButton>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="m-0 text-sm text-muted-foreground" role="status">
            {emptyLabel}
          </p>
        )}
      </div>
    </SectionFrame>
  );
}
