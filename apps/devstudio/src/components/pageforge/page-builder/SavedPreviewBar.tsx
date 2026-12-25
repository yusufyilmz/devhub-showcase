import { format, getMessages, type Locale } from "@internal/config/i18n";
import { Button } from "@mystudio/ui/button";

import { pagePath, releasePath, sitePath } from "@/lib/pageforge/routes";

export function SavedPreviewBar({
  designRevision,
  editorId,
  locale,
  original,
  revision,
  siteId,
  siteTitle,
  stale,
  title,
}: {
  designRevision?: number;
  editorId: string;
  locale: Locale;
  original: boolean;
  revision: number;
  siteId: string;
  siteTitle: string;
  stale: boolean;
  title: string;
}) {
  const copy = getMessages(locale).studio.savedPreview;
  const editor = pagePath(siteId, editorId);
  return (
    <div className="flex flex-wrap items-center justify-between gap-md border-b border-border bg-card px-lg py-md text-foreground">
      <div className="grid min-w-0 gap-xs">
        <div className="flex flex-wrap items-center gap-xs">
          <Button
            className="max-w-full whitespace-normal wrap-anywhere"
            href={sitePath(siteId)}
            size="sm"
            variant="link"
          >
            {siteTitle}
          </Button>
          <strong className="wrap-anywhere">{format(copy.heading, { title })}</strong>
        </div>
        <p className="text-sm text-muted-foreground">
          {format(copy.revision, { revision })}
          {designRevision !== undefined &&
            ` · ${format(copy.design, { revision: designRevision })}`}
        </p>
        {stale && <p role="alert">{copy.stale}</p>}
      </div>
      <div className="flex flex-wrap gap-sm">
        <Button href={original ? `${editor}?builder=original` : editor} variant="outline">
          {copy.back}
        </Button>
        <Button href={releasePath(siteId)}>{copy.review}</Button>
      </div>
    </div>
  );
}
