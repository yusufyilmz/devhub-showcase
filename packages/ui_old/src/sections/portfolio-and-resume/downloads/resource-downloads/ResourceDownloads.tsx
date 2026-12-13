import { safeLink } from "@shared/utils";

import { StudioButton } from "../../../../actions/studio-button";
import { SectionContentFrame } from "../../../section/section-content-frame";

export interface ResourceDownload {
  action?: { href: string; label: string; filename?: string };
  description?: string;
  id: string;
  metadata?: readonly string[];
  title: string;
}

export interface ResourceDownloadsProps {
  description?: string;
  eyebrow?: string;
  note?: string;
  resources: readonly ResourceDownload[];
  showActions?: boolean;
  showMetadata?: boolean;
  title: string;
}

export function ResourceDownloads({
  title,
  description,
  eyebrow,
  note,
  resources,
  showMetadata = true,
  showActions = true,
}: ResourceDownloadsProps) {
  if (!resources.length) return null;

  return (
    <SectionContentFrame
      description={description}
      eyebrow={eyebrow}
      sectionType="resource-downloads"
      title={title}
    >
      <ul className="m-0 grid min-w-0 list-none gap-md p-0 @min-[44rem]:grid-cols-3 @min-[44rem]:gap-lg">
        {resources.map(({ action, description, id, metadata, title }) => (
          <li className="flex min-w-0 flex-col gap-md border-b border-border pb-md" key={id}>
            <div className="grid min-w-0 gap-xs wrap-anywhere">
              <h3 className="text-lg font-semibold">{title}</h3>
              {description && <p className="text-muted-foreground">{description}</p>}
              {showMetadata && metadata && metadata.length > 0 && (
                <p className="font-mono text-xs font-medium text-primary">{metadata.join(" · ")}</p>
              )}
            </div>
            {showActions &&
              action &&
              (safeLink(action.href) || /^\/(?![\\/])/.test(action.href)) && (
                <StudioButton
                  aria-label={`${action.label} ${title}`}
                  className="mt-auto w-full"
                  download={action.filename}
                  href={action.href}
                  variant="outline"
                >
                  {action.label}
                </StudioButton>
              )}
          </li>
        ))}
      </ul>
      {note && <p className="text-sm text-muted-foreground">{note}</p>}
    </SectionContentFrame>
  );
}
