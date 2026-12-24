import "../../section/section-views.css";

import type { CSSProperties } from "react";

import { Quote } from "lucide-react";

import { Card } from "../../cards/card";
import { safeLink as isWebLink } from "../../utils/safe-link";
import { isSectionImage } from "../content/section-image";
import type { SectionProps } from "../types";

export function TestimonialCards({ section }: Pick<SectionProps, "section">) {
  if (!section.items.length) return null;
  const columns = Math.min(section.options?.columns ?? 3, section.items.length);
  return (
    <div
      className="section-view-grid grid gap-md"
      style={{ "--section-columns": columns } as CSSProperties}
    >
      {section.items.map((item) => (
        <Card asChild interaction="static" key={item.id} layout="plain">
          <figure className="m-0 flex h-full min-w-0 flex-col gap-md border-border/70 p-md text-card-foreground only:max-w-3xl sm:p-lg">
            <span
              aria-hidden="true"
              className="grid size-10 place-items-center rounded-lg bg-muted text-foreground"
            >
              <Quote className="size-4" />
            </span>
            {item.body && (
              <blockquote className="m-0 text-base leading-relaxed whitespace-pre-line wrap-anywhere sm:text-lg">
                {item.body}
              </blockquote>
            )}
            {item.details?.length ? (
              <div className="text-sm text-muted-foreground">{item.details.join(" · ")}</div>
            ) : null}
            {item.code && (
              <pre>
                <code>{item.code}</code>
              </pre>
            )}
            <figcaption className="mt-auto flex items-center gap-sm border-t border-border/70 pt-md">
              {isSectionImage(item.imageUrl) ? (
                // biome-ignore lint/performance/noImgElement: user supplied URL; the browser loads it directly, never the app server.
                <img
                  alt=""
                  className="size-9 shrink-0 rounded-full object-cover"
                  height={36}
                  loading="lazy"
                  referrerPolicy="no-referrer"
                  src={item.imageUrl}
                  width={36}
                />
              ) : (
                <span
                  aria-hidden="true"
                  className="grid size-9 shrink-0 place-items-center rounded-full bg-muted font-semibold text-foreground"
                >
                  {item.title.trim().slice(0, 1).toUpperCase()}
                </span>
              )}
              <div className="min-w-0">
                <strong>
                  {isWebLink(item.url) ? <a href={item.url}>{item.title}</a> : item.title}
                </strong>
                {(item.value || item.period) && (
                  <div className="text-sm text-muted-foreground">
                    {[item.value, item.period].filter(Boolean).join(" · ")}
                  </div>
                )}
              </div>
            </figcaption>
          </figure>
        </Card>
      ))}
    </div>
  );
}
