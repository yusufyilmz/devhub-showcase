import { useId } from "react";

import { useMessages } from "@internal/config/i18n/react";
import { Badge } from "@mydevstudio/ui/badge";
import { Button } from "@mydevstudio/ui/button";
import { SectionHeading } from "@mydevstudio/ui/section-heading";

import type { Listing } from "./types";

type Props = {
  listing: Listing;
  description?: string;
  metadata?: readonly string[];
  headingId?: string;
  headingLevel?: 1 | 2 | 3;
  status?: string;
  busy: boolean;
  onOpen: () => void;
};

function availableUrl(raw?: string) {
  const url = raw ? URL.parse(raw) : null;
  if (
    !url ||
    (url.protocol !== "https:" && url.protocol !== "http:") ||
    url.username ||
    url.password
  )
    return;
  return url.href;
}

export function RoleOverview({
  listing,
  description,
  metadata = [],
  headingId,
  headingLevel = 2,
  status,
  busy,
  onOpen,
}: Props) {
  const defaultId = useId();
  const text = useMessages().studio.jobTracker;
  const labels = new Map([
    ["saved", text.saved],
    ["dismissed", text.dismissed],
    ["preparing", text.preparing],
    ["opened", text.opened],
    ["applied", text.applied],
    ["interview", text.interview],
    ["offer", text.offer],
    ["withdrawn", text.withdrawn],
    ["rejected", text.rejected],
  ]);
  const closed = status === "rejected" || status === "withdrawn" || status === "dismissed";
  const href = closed ? undefined : availableUrl(listing.url);
  const label = (status && labels.get(status)) || (!href && text.unavailable);
  const details = [listing.company, listing.location, ...metadata].filter(Boolean).join(" · ");
  return (
    <header className="grid min-w-0 gap-sm wrap-anywhere" data-slot="role-overview">
      <SectionHeading
        description={description}
        eyebrow={details || undefined}
        id={headingId ?? defaultId}
        level={headingLevel}
        title={listing.title}
      />
      <div className="flex min-w-0 flex-wrap items-center gap-sm">
        {label && <Badge variant="outline">{label}</Badge>}
        {href && (
          <Button disabled={busy} onClick={onOpen} type="button">
            {text.open}
          </Button>
        )}
        {href && listing.source === "chatgpt_research" && (
          <a className="text-sm underline" href={href} rel="noopener noreferrer" target="_blank">
            {text.original}
          </a>
        )}
      </div>
    </header>
  );
}
