import { cn } from "cn";
import { ArrowRight } from "lucide-react";

import { Button } from "../../actions/button";
import { Card } from "../../cards/card";
import { Media } from "../../displays/media";
import { getSocialWork } from "../../displays/media/social-work";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { isSectionImage } from "../content/section-image";
import type { SectionProps } from "../types";

export type TemplateGalleryActions = Readonly<
  Record<string, { previewLabel?: string; start?: { href: string; label: string } }>
>;

function TemplateCard({
  action,
  featured,
  headingId,
  item,
}: {
  action?: TemplateGalleryActions[string];
  featured: boolean;
  headingId: string;
  item: SectionProps["section"]["items"][number];
}) {
  const cover = isSectionImage(item.imageUrl) ? item.imageUrl : undefined;
  const start = action?.start;
  const canStart = start && isWebLink(start.href);
  const canPreview = isWebLink(item.url) && !getSocialWork(item.url);

  return (
    <Card
      asChild
      className={cn(
        "grid h-full min-w-0 content-start gap-md rounded-2xl border-border/75 p-sm",
        featured &&
          cover &&
          "items-center @min-[56rem]:grid-cols-[minmax(0,2fr)_minmax(0,1fr)] @min-[56rem]:gap-[3.5rem] @min-[56rem]:pe-xl",
      )}
      interaction="static"
      layout="plain"
    >
      <article aria-labelledby={headingId}>
        {cover && (
          <div
            className={cn(
              "min-w-0 overflow-hidden rounded-xl [&_img]:aspect-[29/15] [&_img]:rounded-none",
              featured && "[&_img]:aspect-[12/7]",
            )}
          >
            <Media imageUrl={cover} title={item.title} />
          </div>
        )}
        <div className="grid min-w-0 content-start gap-sm px-xs pb-xs wrap-anywhere">
          {item.value && (
            <p className="m-0 font-mono text-xs tracking-wide text-muted-foreground">
              {item.value}
            </p>
          )}
          <h3
            className={cn(
              "m-0 text-2xl font-semibold tracking-tight",
              featured && "@min-[56rem]:text-4xl",
            )}
            id={headingId}
          >
            {item.title}
          </h3>
          {item.body && (
            <p className="m-0 text-base leading-relaxed text-muted-foreground">{item.body}</p>
          )}
          {(canStart || canPreview) && (
            <div className="flex flex-wrap items-center gap-s pt-xs">
              {canStart && <Button href={start.href}>{start.label}</Button>}
              {canPreview && (
                <Button endIcon={<ArrowRight />} href={item.url} variant="text">
                  {action?.previewLabel ?? "Preview"}
                </Button>
              )}
            </div>
          )}
        </div>
      </article>
    </Card>
  );
}

export function ShowcaseTemplateGallery({
  actions,
  section,
}: {
  actions?: TemplateGalleryActions;
  section: SectionProps["section"];
}) {
  if (!section.items.length) return null;

  return (
    <ul className="m-0 grid min-w-0 list-none gap-lg p-0 @min-[56rem]:grid-cols-2">
      {section.items.map((item, index) => (
        <li className="min-w-0 first:col-span-full" key={item.id}>
          <TemplateCard
            action={actions?.[item.id]}
            featured={index === 0}
            headingId={`${section.id}-${item.id}-heading`}
            item={item}
          />
        </li>
      ))}
    </ul>
  );
}
